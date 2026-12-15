#!/usr/bin/env python3
# sbomgen - SBOM Overview (xlsx) -> CycloneDX 1.7 JSON
# Copyright (c) 2026 Se-Han Lee (C0D3_S). All rights reserved.
# Copying, modifying or redistributing this file requires the author's written permission.
import contextlib
import io
import json
import locale
import os
import re
import sys
import threading
import uuid
from datetime import datetime, timezone, timedelta

# 엑셀 기반 작업 수행을 위해 필요하므로 예외 처리로 경고 메시지 출력
try:
	import openpyxl
except ImportError:
	sys.exit("openpyxl is required: pip (or pip3) install openpyxl")

SPEC_VERSION = "1.7"  # 출력 JSON이 준수한다고 선언할 CycloneDX 스키마 버전

# 엑셀 시트 검색을 위한 힌트값
MAIN_SHEET_HINT = "sbomcomponentoverview"   # 구성요소 목록 시트
VULN_SHEET_HINT = "vulnerabilityinfo"       # 취약점 정보 시트

# 구성요소 목록(SBOM Component Overview) 시트에서 읽어들일 컬럼 이름 목록
MAIN_COLUMNS = [
	"Component", "Package / Product Name", "Supplier", "Representative Version",
	"License / Confidentiality", "Verification Status", "Last Verified Date",
	"Component Identifier (purl)", "Component Identifier (cpe)",
	"Hash Value", "Hash Algorithm", "Verified By", "Notes",
]

# 취약점 정보(Vulnerability Info) 시트에서 읽어들일 컬럼 이름 목록
VULN_COLUMNS = [
	"Component", "Package / Product Name", "Version", "Check Source",
	"Last Checked Date", "Checked By", "Vulnerability Found",
	"CVE / Advisory ID", "CWE ID", "Severity", "Status", "Notes",
]

# CycloneDX 규격상 hash.content(해시값)는 정해진 길이의 16진수 문자열이어야 하고, hash.alg(알고리즘)는 아래 열거된 값 중 하나여야 함
# 그 외의 값(예: "Unknown")은 hashes[] 배열에 넣을 수 없으며, 그런 경우에는 배열 대신 속성(property)으로 기록하여 "해시값을 알 수 없음"을 명시하면서도 문서가 스키마에 부합하도록 유지함
HASH_ALG_ENUM = {"MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512",
				 "SHA3-256", "SHA3-384", "SHA3-512",
				 "BLAKE2b-256", "BLAKE2b-384", "BLAKE2b-512", "BLAKE3"}
# 허용되는 16진수 해시 길이(문자 수) - 출력 비트수 ÷ 4 로 계산되며, 서로 다른 알고리즘이라도 출력 길이가 같으면 같은 값으로 수렴하므로 5가지만 필요함
# 32  : MD5(128비트)
# 40  : SHA-1(160비트)
# 64  : SHA-256 / SHA3-256 / BLAKE2b-256 / BLAKE3 (256비트)
# 96  : SHA-384 / SHA3-384 / BLAKE2b-384 (384비트)
# 128 : SHA-512 / SHA3-512 / BLAKE2b-512 (512비트)
# 즉, HASH_ALG_ENUM의 12개 알고리즘 전부가 아래 5개 길이 안에 포함됨
HASH_HEX_LENGTHS = {32, 40, 64, 96, 128}

# CycloneDX의 severity(심각도)는 정해진 값만 허용하는 열거형임
# 그 외 입력값(한글 표기 등)은 아래 표로 정규화하고, 매칭 안 되면 제외함
SEVERITY_MAP = {
	"critical": "critical", "high": "high", "medium": "medium", "low": "low",
	"info": "info", "informational": "info", "none": "none", "unknown": "unknown",
	"심각": "critical", "높음": "high", "보통": "medium", "중간": "medium", "낮음": "low",
	"정보": "info",
}

# CycloneDX가 허용하는 severity 값의 전체 집합 (정규화 결과가 이 안에 들어야 유효)
VALID_SEVERITIES = {"critical", "high", "medium", "low", "info", "none", "unknown"}

def _normalize(text):
	# 문자열을 소문자로 바꾸고 영문/숫자만 남김
	# 시트 이름 비교 등에서 공백/대소문자/특수문자 차이를 무시하고 매칭하기 위한 헬퍼 함수
	return re.sub(r"[^a-z0-9]", "", str(text).lower())

def _find_sheet(wb, hint):
	# 엑셀 양식에서 정규화한 이름이 hint와 일치하는 시트를 찾아 반환하고 없으면 None
	for sn in wb.sheetnames:
		if _normalize(sn) == hint:
			return wb[sn]
	return None

def _find_header(ws, marker_text, max_rows=40, max_cols=30):
	# 시트 안에서 marker_text와 정확히 일치하는 셀을 찾아 그 (행, 열) 쌍을 반환
	# 예: "Component" 셀을 찾으면 그 위치가 헤더 행의 시작점이 됨
	for r in range(1, min(ws.max_row, max_rows) + 1):
		for c in range(1, min(ws.max_column, max_cols) + 1):
			if str(ws.cell(row=r, column=c).value).strip() == marker_text:
				return r, c
	return None, None

def slugify(text):
	# 임의의 문자열을 식별자(bom-ref 등)로 쓰기 좋은 형태로 바꿈
	# 소문자화 → 영문/숫자/./_/- 외 문자는 '-'로 치환 → 연속 '-' 정리
	# 결과가 비면 기본값 "component"를 반환
	text = str(text).lower().strip()
	text = re.sub(r"[^a-z0-9._-]+", "-", text)
	text = re.sub(r"-+", "-", text).strip("-")
	return text or "component"

def _clean(value):
	# 셀 값을 안전하게 문자열로 변환
	# None이면 빈 문자열, 그 외엔 앞뒤 공백 제거
	if value is None:
		return ""
	return str(value).strip()

def _date_only(value):
	# 날짜/시간 값에서 날짜 부분만 취함 (예: "2026-07-24 00:00:00" -> "2026-07-24")
	v = _clean(value)
	return v.split(" ")[0] if v else ""

def _is_placeholder(record):
	# 아직 양식의 예시 텍스트가 남아 있는 행인지 판별함
	# "(example)"이나 "[example" 문구가 있으면 예시 행으로 보고, 실제 데이터인 것처럼 조용히 출력되지 않도록 상위에서 표시(flag)해 둠
	blob = " ".join(_clean(v) for v in record.values()).lower()
	return "(example)" in blob or "[example" in blob

def _map_columns_by_name(ws, header_row, header_col, expected_columns):
	# 헤더 이름을 읽어 {컬럼 이름 -> 워크시트 열 번호} 매핑을 만듦
	# 반환값: (매핑 딕셔너리, 찾지 못한 컬럼 이름 목록)
	mapping = {}
	# 헤더 시작 셀에서 오른쪽으로 넉넉히(최대 60칸) 훑으며 헤더 라벨을 수집함
	for offset in range(0, 60):
		col = header_col + offset
		if col > ws.max_column:
			break
		label = _clean(ws.cell(row=header_row, column=col).value)
		# 같은 이름이 중복되면 처음 나온 열을 우선함
		if label and label not in mapping:
			mapping[label] = col

	# 기대한 컬럼 중 시트에 없는 것들을 따로 모아 반환 (상위에서 경고 출력에 사용)
	missing = [name for name in expected_columns if name not in mapping]
	return mapping, missing

def _row_record(ws, row, mapping, expected_columns):
	# 이름 기반 매핑을 이용해 한 행을 {컬럼 이름 -> 값} 딕셔너리로 읽음
	# 시트에 없는 컬럼은 값이 None으로 채워짐
	record = {}
	for name in expected_columns:
		col = mapping.get(name)
		record[name] = ws.cell(row=row, column=col).value if col else None
	return record

def read_main_rows(wb):
	# 구성요소 목록 시트를 읽어, 각 행을 {컬럼 이름 -> 값} 딕셔너리 리스트로 반환
	ws = _find_sheet(wb, MAIN_SHEET_HINT)
	if ws is None:
		sys.exit(f"'SBOM Component Overview' 시트를 찾을 수 없습니다. 존재하는 시트: {wb.sheetnames}")

	# "Component" 셀을 찾아 헤더의 시작 위치(행 hr, 열 hc)를 확정
	hr, hc = _find_header(ws, "Component")
	if hr is None:
		sys.exit("Could not locate the 'Component' header cell in the overview sheet.")

	# 헤더 이름 기반으로 컬럼 위치를 매핑함 기대 컬럼이 없으면 경고만 하고 진행
	mapping, missing = _map_columns_by_name(ws, hr, hc, MAIN_COLUMNS)
	if missing:
		print(f"WARNING: these expected columns were not found in the overview sheet and "
			  f"will be treated as empty: {missing}", file=sys.stderr)

	# rows: 실제 데이터 행, skipped_blank: 빈 행 수, placeholders: 예시 텍스트가 남은 행 수
	rows, skipped_blank, placeholders = [], 0, 0
	for r in range(hr + 1, ws.max_row + 1):
		record = _row_record(ws, r, mapping, MAIN_COLUMNS)

		# 모든 칸이 비어 있으면 건너뜀
		if not any(_clean(v) for v in record.values()):
			skipped_blank += 1
			continue

		# Component(구성요소명)가 없으면 SBOM 항목으로 만들 수 없으므로 경고 후 건너뜀
		category = _clean(record.get("Component"))
		if not category:
			print(f"WARNING: skipped row {r} - no Component value.", file=sys.stderr)
			continue

		# 예시 텍스트가 남아 있는지 표시해 둠 (뒤에서 제출 전 확인용 카운트에 사용)
		record["_is_placeholder"] = _is_placeholder(record)
		if record["_is_placeholder"]:
			placeholders += 1
		rows.append(record)

	print(f"Overview: {len(rows)} component row(s) read "
		  f"({placeholders} still contain template example text, {skipped_blank} blank skipped)")
	return rows

def _clean_hash(value):
	# 해시값을 정규화함: "sha256:" 같은 접두사가 있으면 떼어 내고 공백을 제거함
	text = _clean(value)
	if ":" in text:
		text = text.split(":", 1)[1]
	return text.strip()

def _hash_entry(value, algorithm):
	# 스키마에 유효한 CycloneDX 해시 딕셔너리를 반환, 유효하지 않으면 None을 반환
	# CycloneDX는 (1) 알려진 알고리즘과 (2) 정해진 길이의 16진수 해시값을 요구
	# 따라서 "Unknown"이거나 형식이 어긋난 값은 여기서 걸러 내고 상위 함수에서 속성(property)으로 대체 기록
	content = _clean_hash(value)
	alg = _clean(algorithm)
	# (1) 값이 비었거나 "unknown"이면 해시 배열에 넣지 않음
	if not content or content.lower() == "unknown":
		return None
	# (2) 알고리즘이 허용 목록에 없으면 제외
	if alg not in HASH_ALG_ENUM:
		return None
	# (3) 길이가 규격과 맞지 않거나 16진수가 아니면 제외
	if len(content) not in HASH_HEX_LENGTHS or not re.fullmatch(r"[a-fA-F0-9]+", content):
		return None
	return {"alg": alg, "content": content.lower()}

def main_row_to_component(record):
	# 구성요소 시트의 한 행(record)을 CycloneDX 컴포넌트 딕셔너리로 변환

	# --- 각 컬럼 값 읽기 ---
	category = _clean(record["Component"])                       # 구성요소 대분류(예: MCAL)
	pkg_name = _clean(record.get("Package / Product Name"))      # 실제 패키지/제품명
	supplier = _clean(record.get("Supplier"))                    # 공급사
	version = _clean(record.get("Representative Version"))       # 대표 버전
	lic = _clean(record.get("License / Confidentiality"))        # 라이선스/기밀 표시
	status = _clean(record.get("Verification Status")) or "UNVERIFIED"  # 확인 상태(기본 미확인)
	verified_date = _date_only(record.get("Last Verified Date")) # 최종 확인일
	verified_by = _clean(record.get("Verified By"))              # 확인자
	purl_id = _clean(record.get("Component Identifier (purl)"))  # 구성요소 식별자(purl)
	cpe_id = _clean(record.get("Component Identifier (cpe)"))    # 구성요소 식별자(cpe)
	hash_value = record.get("Hash Value")                        # 해시값
	hash_alg = record.get("Hash Algorithm")                      # 해시 알고리즘
	notes = _clean(record.get("Notes"))                          # 비고

	# --- 표시 이름과 고유 식별자(bom-ref) 생성 ---
	# 패키지명이 있으면 그대로 사용, 없으면 대분류명을 표시 이름으로 사용
	display_name = pkg_name or category
	# 공급사와 이름을 조합해 slug 생성, 버전이 있으면 뒤에 붙여 bom-ref로 사용
	slug = slugify(f"{supplier}-{display_name}") if supplier else slugify(display_name)
	bom_ref = f"{slug}-{slugify(version)}" if version else slug

	# --- 컴포넌트 기본 골격 ---
	comp = {
		"bom-ref": bom_ref,      # 이 SBOM 안에서 이 컴포넌트를 가리키는 고유 참조값
		"type": "library",       # 구성요소 종류(라이브러리로 통일)
		"group": category,       # 대분류를 group 필드에 보존
		"name": display_name,
	}
	# 값이 있는 항목만 선택적으로 채움 (빈 필드를 만들지 않기 위함)
	if version:
		comp["version"] = version
	if supplier:
		comp["supplier"] = {"name": supplier}
	if lic:
		comp["licenses"] = [{"license": {"name": lic}}]
	if notes:
		comp["description"] = notes

	# --- 구성요소 식별자 처리 ---
	# purl과 CPE를 각각 별도 컬럼에서 읽어 CycloneDX 전용 필드에 넣음
	# (purl은 OSV 등 오픈소스 DB, CPE는 NVD 조회에 쓰이므로 둘 다 있으면 둘 다 기재)
	# 형식이 맞지 않는 값이나 "Unknown"은 속성(property)으로 보존하여
	# 값이 조용히 사라지지 않게 하고, 확인이 필요한 상태임을 남김
	unknown_ids, odd_ids = [], []
	for label, value, prefix, field in (
			("purl", purl_id, "pkg:", "purl"),
			("cpe", cpe_id, "cpe:", "cpe")):
		if not value or value.lower() == "unknown":
			unknown_ids.append(label)
		elif value.startswith(prefix):
			comp[field] = value
		else:
			# 형식이 어긋난 값은 표준 필드에 넣으면 취약점 조회가 어긋나므로 속성으로만 남김
			print(f"WARNING: '{display_name}' {label} '{value}' does not start with "
				  f"'{prefix}' - recorded as a note, not a {label}.", file=sys.stderr)
			odd_ids.append(f"{label}={value}")

	ident_prop = None
	if odd_ids:
		ident_prop = "unrecognised: " + ", ".join(odd_ids)
	elif unknown_ids:
		ident_prop = "Unknown (" + ", ".join(unknown_ids) + ")"

	# --- 해시 처리 ---
	# 값이 유효한 해시일 때만 hashes[] 배열에 삽입
	# 그렇지 않으면 "알 수 없음/사용 불가"임을 속성으로 기록하여 SBOM 스키마에 부합하도록 유지
	h = _hash_entry(hash_value, hash_alg)
	hash_prop = None
	if h:
		comp["hashes"] = [h]
	else:
		raw = _clean(hash_value)
		# 값이 있는데 유효한 해시가 아니면(예: 예시 텍스트) 경고하고 note로만 남김
		if raw and raw.lower() != "unknown":
			print(f"WARNING: '{display_name}' hash '{raw}' is not a valid "
				  f"{_clean(hash_alg) or 'hash'} digest - recorded as a note, not a hash.",
				  file=sys.stderr)
			hash_prop = f"unrecognised: {raw}"
		else:
			hash_prop = "Unknown"

	# --- 속성(properties) 구성 ---
	# 표준 필드로 표현하기 애매한 정보(대분류, 확인 상태/이력 등)를 속성으로 담음
	props = [{"name": "sbom:component_type", "value": category},
			 {"name": "verification:status", "value": status}]
	if ident_prop:
		props.append({"name": "sbom:component_identifier", "value": ident_prop})
	if hash_prop:
		props.append({"name": "sbom:hash_status", "value": hash_prop})
	if verified_date:
		props.append({"name": "verification:date", "value": verified_date})
	if verified_by:
		props.append({"name": "verification:verified_by", "value": verified_by})
	# 예시 텍스트가 남은 행이면, 제출 전 교체가 필요함을 명시적으로 표시
	if record.get("_is_placeholder"):
		props.append({"name": "sbom:data_state",
					  "value": "TEMPLATE EXAMPLE - replace with confirmed values before submission"})
	comp["properties"] = props

	return comp

def _parse_cwes(value):
	# CycloneDX는 CWE 코드를 '숫자만'으로 이루어진 정수 배열로 요구함
	# 'CWE-787', '787', 그리고 'CWE-787, CWE-120' 같은 복수 입력을 모두 처리
	text = _clean(value)
	if not text:
		return []
	codes = []
	# 쉼표/세미콜론/슬래시/공백 등으로 구분된 각 토큰에서 숫자만 뽑아 정수로 변환
	for token in re.split(r"[,;/|\s]+", text):
		digits = re.sub(r"[^0-9]", "", token)
		if digits:
			codes.append(int(digits))
	# 순서를 유지하면서 중복을 제거
	seen, out = set(), []
	for c in codes:
		if c not in seen:
			seen.add(c)
			out.append(c)
	return out

def _normalise_severity(value):
	# 스키마에 유효한 severity 값을 반환, 값이 없거나 'N/A'면 None(=필드 생략)
	raw = _clean(value)
	if not raw or raw.lower() in ("n/a", "na", "-"):
		return None
	key = raw.strip().lower()
	# 정규화 표에 있으면 대응 값으로, 없으면 경고 후 'unknown'으로 처리
	if key in SEVERITY_MAP:
		return SEVERITY_MAP[key]
	print(f"WARNING: severity '{raw}' is not a valid CycloneDX value "
		  f"({sorted(VALID_SEVERITIES)}) - recorded as 'unknown'.", file=sys.stderr)
	return "unknown"

# 엑셀의 Status 컬럼 값을 CycloneDX의 analysis.state 값으로 대응시키는 표
# (예: 'Open' -> 'exploitable' = 악용 가능, 'Mitigated' -> 'resolved' = 조치 완료)
ANALYSIS_STATE_MAP = {
	"monitoring": "in_triage",
	"open": "exploitable",
	"mitigated": "resolved",
	"risk accepted": "exploitable",
	"false positive": "false_positive",
	"not affected": "not_affected",
}

def read_vuln_rows(wb):
	# 취약점 정보 시트를 읽어 행 목록을 반환함 시트가 없으면 빈 목록(취약점 없음)으로 처리
	ws = _find_sheet(wb, VULN_SHEET_HINT)
	if ws is None:
		return []

	hr, hc = _find_header(ws, "Component")
	if hr is None:
		print("WARNING: 'Vulnerability Info' sheet found but header row not located.", file=sys.stderr)
		return []

	mapping, missing = _map_columns_by_name(ws, hr, hc, VULN_COLUMNS)
	if missing:
		print(f"WARNING: these expected columns were not found in the Vulnerability Info sheet "
			  f"and will be treated as empty: {missing}", file=sys.stderr)

	rows = []
	for r in range(hr + 1, ws.max_row + 1):
		record = _row_record(ws, r, mapping, VULN_COLUMNS)
		# 완전히 빈 행은 건너뜀
		if not any(_clean(v) for v in record.values()):
			continue
		if not _clean(record.get("Component")):
			# 데이터는 있는데 Component 값이 없으면 어느 구성요소에 연결할지 알 수 없음
			# 조용히 버리지 않고, 어떤 데이터가 누락되는지 눈에 띄게 경고함
			filled = {k: _clean(v) for k, v in record.items() if _clean(v)}
			print(f"WARNING: Vulnerability Info row {r} has no Component value and was SKIPPED. "
				  f"Its data will not appear in the SBOM: {filled}", file=sys.stderr)
			continue
		record["_row"] = r   # 나중에 참고할 수 있도록 원본 행 번호를 보관
		rows.append(record)

	print(f"Vulnerability Info: {len(rows)} row(s) read")
	return rows

def apply_vuln_rows(bom, vuln_rows):
	# 취약점 시트의 각 행을 SBOM에 반영함
	#  - 실제로 발견된 건(Found == 'Yes' 이고 ID가 있음) -> CycloneDX 'vulnerabilities' 항목으로 등록
	#  - 그 외(미확인/해당없음/없음) -> 해당 구성요소의 '확인 이력' 속성으로만 기록
	# '없음' or '미확인'은 취약점이 아니므로 vulnerabilities[]에 추가 X
	components = bom.get("components", [])

	# 구성요소를 대분류(group)별로 묶어 두어, 취약점 행과 빠르게 매칭할 수 있게 함
	by_category = {}
	for c in components:
		by_category.setdefault(_clean(c.get("group")), []).append(c)

	vulnerabilities = bom.setdefault("vulnerabilities", [])
	# unmatched: 대응 구성요소를 못 찾은 행, added: 등록된 취약점 수, attested: 확인 이력만 남긴 수
	unmatched, added, attested = set(), 0, 0

	for row in vuln_rows:
		category = _clean(row.get("Component"))
		pkg = _clean(row.get("Package / Product Name"))

		# 1) 같은 대분류의 구성요소 후보를 찾음
		candidates = by_category.get(category, [])
		# 2) 패키지명이 있으면 이름이 서로 포함 관계인 것으로 후보를 좁힘
		if pkg:
			narrowed = [c for c in candidates if _normalize(pkg) in _normalize(c.get("name", ""))
						or _normalize(c.get("name", "")) in _normalize(pkg)]
			if narrowed:
				candidates = narrowed

		# 매칭되는 구성요소가 없으면(=Overview 시트에 없는 항목) 기록해 두고 건너뜀
		if not candidates:
			unmatched.add(f"{category} / {pkg}")
			continue

		found = _clean(row.get("Vulnerability Found"))
		vid = _clean(row.get("CVE / Advisory ID"))

		# ===== (A) 실제 취약점으로 등록하는 경우 =====
		if found == "Yes" and vid:
			entry = {
				"id": vid, # CVE/권고 ID
				"source": {"name": _clean(row.get("Check Source")) or "Unknown"}, # 확인 출처
				"affects": [{"ref": c["bom-ref"]} for c in candidates], # 영향받는 구성요소들
			}
			# CWE 코드(복수 가능)
			cwes = _parse_cwes(row.get("CWE ID"))
			if cwes:
				entry["cwes"] = cwes
			# 심각도
			sev = _normalise_severity(row.get("Severity"))
			if sev:
				entry["ratings"] = [{"severity": sev}]

			# Status 컬럼 -> analysis.state(조치 상태)로 변환
			status_raw = _clean(row.get("Status"))
			if status_raw and status_raw.lower() not in ("n/a", "na", "-"):
				state = ANALYSIS_STATE_MAP.get(status_raw.lower())
				if state:
					analysis = {"state": state}
					# 'Risk accepted'(위험 수용)인 경우 설명을 덧붙임
					if status_raw.lower() == "risk accepted":
						analysis["detail"] = "Risk formally accepted by the organisation."
					entry["analysis"] = analysis
				else:
					# 대응표에 없는 상태값이면 표준 필드로 못 넣으므로 설명에만 남긴다는 취지로 경고
					print(f"WARNING: status '{status_raw}' has no CycloneDX analysis.state "
						  f"equivalent - kept in description only.", file=sys.stderr)

			note = _clean(row.get("Notes"))
			if note:
				entry["description"] = note
			vulnerabilities.append(entry)
			added += 1
		# ===== (B) 취약점이 아닌 '확인 이력'만 남기는 경우 =====
		else:
			# 'Yes'인데 ID가 없으면 취약점으로 등록할 수 없으므로 경고 후 이력으로만 남김
			if found == "Yes" and not vid:
				print(f"WARNING: '{category} / {pkg}' marked Yes but has no CVE/Advisory ID - "
					  f"recorded as monitoring status only.", file=sys.stderr)
			# 확인 출처/일자/확인자/결과를 속성으로 구성
			props = [
				{"name": "vuln_check:source", "value": _clean(row.get("Check Source"))},
				{"name": "vuln_check:last_checked", "value": _date_only(row.get("Last Checked Date"))},
				{"name": "vuln_check:checked_by", "value": _clean(row.get("Checked By"))},
				{"name": "vuln_check:result", "value": found or "Not Checked Yet"},
			]
			# 값이 있는 속성만 남김
			props = [p for p in props if p["value"]]
			# 매칭된 각 구성요소에 확인 이력 속성을 붙임 (기존 vuln_check 속성은 교체)
			for c in candidates:
				c.setdefault("properties", [])
				c["properties"] = [p for p in c["properties"] if not p["name"].startswith("vuln_check:")]
				c["properties"].extend(props)
				attested += 1

	# 등록된 취약점이 하나도 없으면 빈 배열을 남기지 않고 아예 제거
	if not vulnerabilities:
		bom.pop("vulnerabilities", None)

	# 매칭 실패한 행이 있으면(=Overview에 없는 구성요소를 가리킴) 한 번에 경고
	if unmatched:
		print(f"WARNING: vulnerability rows with no matching component: {sorted(unmatched)}", file=sys.stderr)

	print(f"Vulnerability Info applied: {added} vulnerabilities[] entr(y/ies), "
		  f"{attested} component(s) given a monitoring status")
	return bom

def build_bom(components, product_name, product_version):
	# 신규 생성 모드: 구성요소 목록으로 CycloneDX BOM(JSON 뼈대)을 만듦
	kst = timezone(timedelta(hours=9))   # 한국 표준시(KST, UTC+9)
	return {
		"bomFormat": "CycloneDX",
		"specVersion": SPEC_VERSION,
		"serialNumber": f"urn:uuid:{uuid.uuid4()}",   # 이 SBOM 문서의 고유 식별자
		"version": 1,                                 # SBOM 문서 리비전(신규는 1)
		"metadata": {
			"timestamp": datetime.now(kst).strftime("%Y-%m-%dT%H:%M:%S+09:00"),  # 생성 시각
			# 이 SBOM을 생성한 도구 정보
			"tools": {"components": [
				{"type": "application", "name": "sbomgen", "version": "1.0"}
			]},
			# 이 SBOM이 설명하는 대상 제품(제어기)
			"component": {
				"bom-ref": f"{slugify(product_name)}-{slugify(product_version)}",
				"type": "device",
				"name": product_name,
				"version": product_version,
			},
			# 이 SBOM의 작성 방식을 설명하는 부가 속성
			"properties": [
				{"name": "sbom:granularity",
				 "value": "component-level (one entry per supplied package, not per module)"},
				{"name": "sbom:source", "value": "Generated from component-level SBOM Excel workbook"},
			],
		},
		"components": components,   # 구성요소 목록
	}

# 새로 생성한 구성요소들을 기존 CycloneDX 파일에 병합함
def merge_into_existing(existing_path, components, vuln_rows_present):
	# 병합 모드: 주로 Black Duck 등으로 먼저 만든 SBOM에 엑셀 수기 입력분을 합칠 때 사용
	# 매칭 기준은 파일 이름과 버전, 일치하면 교체 없으면 새로 추가
	# 기존 BOM에는 있으나 엑셀에는 없는 항목은 자동으로 지우지 않음
	# 원본(기준 자료)에서 지워진 항목을 말없이 남겨 두면 제품 구성을 잘못 나타낼 수 있으므로 삭제 여부는 담당자가 판단하도록 경고로만 알림
	with open(existing_path, encoding="utf-8") as f:
		bom = json.load(f)

	existing = bom.setdefault("components", [])
	index = {(c.get("name"), c.get("version")): i for i, c in enumerate(existing)}
	pre_existing = list(index.keys())

	added, updated = 0, 0
	incoming_keys = set()
	for comp in components:
		key = (comp.get("name"), comp.get("version"))
		incoming_keys.add(key)
		if key in index:
			existing[index[key]] = comp
			updated += 1
		else:
			existing.append(comp)
			added += 1

	# 기존 BOM에만 있는 구성요소는 '스캐너 우선' 워크플로우에서 정상적인 상황임
	# (Black Duck 같은 도구가 잡아낸 패키지 관리형 오픈소스의 경우, 엑셀에서는 의도적으로 다시 나열하지 않기 때문임)
	# 따라서 오류가 아니라 정보성 안내로만 출력함
	scanner_only = [f"{n} ({v})" for (n, v) in pre_existing if (n, v) not in incoming_keys]
	if scanner_only:
		print(f"INFO: {len(scanner_only)} component(s) came only from '{existing_path}' "
			  f"(e.g. scanner-detected) and were kept: {scanner_only}", file=sys.stderr)

	# 중복 의심 항목을 표시함: 같은 소프트웨어가 스캐너에서 한 번, 엑셀 수기에서 한 번, 서로 다른 이름/버전 문자열로 두 번 들어간 경우임
	# 자동으로 합치면 어느 한쪽의 정보가 사라질 수 있으므로, 담당자가 직접 정리하도록 경고만 남김
	dupes = []
	for (en, ev) in pre_existing:
		if not en:
			continue
		en_norm = _normalize(en)
		for comp in components:
			cn = comp.get("name") or ""
			cv = comp.get("version") or ""
			if (en, ev) == (cn, cv):
				continue
			cn_norm = _normalize(cn)
			if en_norm and (en_norm in cn_norm or cn_norm in en_norm):
				dupes.append(f"'{en} ({ev})' vs '{cn} ({cv})'")
	if dupes:
		print(f"WARNING: {len(dupes)} possible duplicate(s) - the same software may be listed twice, "
			  f"once from the existing BOM and once from the spreadsheet. Review and consolidate: "
			  f"{dupes}", file=sys.stderr)

	# 취약점은 엑셀 기준으로 다시 반영하므로, 이전에 생성된 항목은 지워 오래된/중복된 취약점이 남지 않게 함
	if vuln_rows_present:
		bom.pop("vulnerabilities", None)

	# 병합 결과는 이 도구의 SPEC_VERSION 기준으로 작성되므로, 원본 도구가 남긴 specVersion을 그대로 두지 않고 현재 버전으로 갱신
	original_spec = bom.get("specVersion")
	if original_spec != SPEC_VERSION:
		bom["specVersion"] = SPEC_VERSION
		print(f"INFO: specVersion updated {original_spec} -> {SPEC_VERSION} to match the "
			  f"merged content.", file=sys.stderr)

	# 병합이 일어났으므로 문서 리비전을 1 올리고, 타임스탬프를 갱신
	bom["version"] = bom.get("version", 1) + 1
	kst = timezone(timedelta(hours=9))
	meta = bom.setdefault("metadata", {})
	meta["timestamp"] = datetime.now(kst).strftime("%Y-%m-%dT%H:%M:%S+09:00")

	# 원본 BOM을 만든 도구와 함께 sbomgen도 기록
	# 아울러 예전 방식인 metadata.tools의 '배열 형태'를 1.5부터 쓰는 '객체(components) 형태'로 변환
	tools = meta.get("tools")
	if isinstance(tools, list):
		migrated = [{"type": "application",
					 "name": t.get("name", "unknown"),
					 "version": t.get("version", "")} for t in tools if isinstance(t, dict)]
		meta["tools"] = {"components": migrated}
	elif not isinstance(tools, dict):
		meta["tools"] = {"components": []}
	tool_components = meta["tools"].setdefault("components", [])
	if not any(t.get("name") == "sbomgen" for t in tool_components):
		tool_components.append({"type": "application", "name": "sbomgen", "version": "1.0"})

	# 이번 병합 내역을 리비전 노트로 남김
	meta.setdefault("properties", []).append({
		"name": "revision:note",
		"value": f"Merged {added} new + {updated} updated component(s) from spreadsheet on "
				 f"{datetime.now(kst).strftime('%Y-%m-%d')}.",
	})

	print(f"Merge complete: {added} new, {updated} updated (BOM version -> {bom['version']})")
	return bom

# 실제 변환을 수행하는 핵심 함수
def run_conversion(excel_path, output, product_name, product_version, merge_into=None):
	# data_only=True: 셀의 수식이 아니라 '계산된 값'을 읽음
	wb = openpyxl.load_workbook(excel_path, data_only=True)

	# 1) 구성요소 목록 시트를 읽음
	main_rows = read_main_rows(wb)
	if not main_rows:
		sys.exit("No category rows found.")

	# 2) 각 행을 CycloneDX 컴포넌트로 변환
	components = [main_row_to_component(r) for r in main_rows]

	# 3) bom-ref는 BOM 안에서 고유해야 하므로, 충돌이 있으면 뒤에 번호를 붙여 구분
	seen_refs = {}
	for c in components:
		ref = c["bom-ref"]
		if ref in seen_refs:
			seen_refs[ref] += 1
			c["bom-ref"] = f"{ref}-{seen_refs[ref]}"
			print(f"NOTE: duplicate bom-ref '{ref}' disambiguated to '{c['bom-ref']}'.", file=sys.stderr)
		else:
			seen_refs[ref] = 0

	# 4) 아직 확인되지 않은(UNVERIFIED) 구성요소가 있으면 알려 줌
	unverified = [c["name"] for c in components
				  if any(p["name"] == "verification:status" and p["value"] == "UNVERIFIED"
						 for p in c["properties"])]
	if unverified:
		print(f"NOTE: {len(unverified)} component(s) still UNVERIFIED: {unverified}", file=sys.stderr)

	# 5) 예시 텍스트가 남은 행이 있으면(제출 전 교체 필요) 알려 줌
	placeholders = [c["name"] for c in components
					if any(p["name"] == "sbom:data_state" for p in c["properties"])]
	if placeholders:
		print(f"NOTE: {len(placeholders)} row(s) still contain template example text and are flagged "
			  f"in the output: {placeholders}", file=sys.stderr)

	# 6) 취약점 시트를 읽음
	vuln_rows = read_vuln_rows(wb)

	# 7) 병합 모드면 기존 파일에 합치고, 아니면 새 BOM을 만듦
	if merge_into:
		bom = merge_into_existing(merge_into, components, bool(vuln_rows))
	else:
		bom = build_bom(components, product_name, product_version)

	# 8) 취약점 정보를 반영
	if vuln_rows:
		bom = apply_vuln_rows(bom, vuln_rows)

	# 9) 결과를 JSON 파일로 저장 (ensure_ascii=False: 한글이 깨지지 않도록)
	with open(output, "w", encoding="utf-8") as f:
		json.dump(bom, f, ensure_ascii=False, indent=2)

	print(f"Done: {output} ({len(components)} component(s))")
	return len(components)
