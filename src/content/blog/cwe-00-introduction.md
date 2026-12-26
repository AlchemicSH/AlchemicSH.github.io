---
title: "[CWE] 00. What is CWE?"
description: "보안 뉴스에 꼭 나오는 CWE-79, CWE-787 같은 번호의 정체! CVE와는 뭐가 다른지, 왜 CWE-1은 약점이 아닌지, 957개의 약점이 어떻게 정리되어 있는지, 그리고 2026년 가장 위험한 약점 TOP 25까지. CWE 전체 해설 시리즈의 첫걸음입니다."
date: 2026-12-27
category: Security
subcategory: CWE
tags: [CWE, Security]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
오늘부터 새로운 시리즈를 시작합니다! 소프트웨어와 하드웨어의 약점에 번호를 붙여 정리한 CWE를, **처음부터 최신 번호까지** 전부 쉽게 풀어보려고 합니다. 본 포스팅에서는 그 준비운동으로 CWE가 무엇인지 알아보도록 하겠습니다!

</div>

## 0x01. What is CWE?

> 실수에도 이름표가 필요해! 🏷️

### 0x01 - 1. A Dictionary of Mistakes

병원에 가면 의사 선생님이 진단서에 병 이름과 함께 `질병 코드`를 적어줍니다. 사람마다 "머리가 지끈지끈해요", "골이 띵해요" 하고 다르게 말해도, 코드가 같으면 전 세계 의사가 **같은 병**으로 알아듣죠. 🏥  

보안에도 똑같은 것이 있습니다. 바로 `CWE(Common Weakness Enumeration)`입니다. 우리말로 풀면 "흔한 약점 목록"이에요. 개발자가 저지르기 쉬운 실수 하나하나에 번호와 이름을 붙여둔 **실수 사전**이죠! 📖  

예를 들어 "배열 칸을 넘어가서 값을 썼다"는 실수는 사람마다 `버퍼 오버플로우`, `메모리 침범`, `범위 밖 쓰기`처럼 제각각 부릅니다. 하지만 `CWE-787`이라고 하면 누구에게나 같은 뜻이 됩니다. 👍  

CWE는 미국의 비영리 기관인 `MITRE(마이터)`가 관리합니다. 1999년에 CVE 목록을 만들면서 약점을 분류하기 시작했고, 2005년에 290가지 약점을 정리한 `PLOVER`라는 문서를 거쳐, **2006년에 첫 CWE 목록**이 나왔습니다 [1]. 2020년에는 하드웨어 약점까지 들어왔고 [1], 2026년은 CWE가 20살이 된 해랍니다! 🎂  

### 0x01 - 2. CWE vs CVE

이름이 비슷해서 정말 많이 헷갈리는 짝꿍이 있습니다. 바로 `CVE(Common Vulnerabilities and Exposures)`입니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1DEAeaxN7whlJD0s8bmMKDC7uP13Mw-Vl" alt="cwe_vs_cve"></p>

- `CWE` 👉 **실수의 종류**입니다. "문을 안 잠그고 외출하는 실수"처럼요.
- `CVE` 👉 **실제로 일어난 사건 하나**입니다. "○○아파트 101호가 문을 안 잠갔음"처럼요.

여기서 "사건"은 해킹을 당했다는 뜻이 아니라, **특정 제품에서 실제로 발견된 취약점 하나**를 말합니다. 공격에 쓰이기 전에 발견되어 고쳐진 것도 CVE 번호를 받아요. 실수의 종류는 하나인데 사건은 수없이 많겠죠? 그래서 CWE 번호 하나에 수많은 CVE가 연결됩니다. [C 언어 10편](/blog/c-language-10-array/)에서 만났던 하트블리드를 떠올려보면, 사건 번호는 `CVE-2014-0160`이고 실수의 종류는 `CWE-125`(범위 밖 읽기)입니다. CWE 공식 페이지에도 `CWE-125`의 실제 사례로 하트블리드가 올라가 있어요 [2].  

그럼 `약점(Weakness)`과 `취약점(Vulnerability)`은 뭐가 다를까요? CWE의 용어집에서는 **약점**을 "특정한 상황에서 취약점이 생기는 데 한몫할 수 있는 상태"로, **취약점**을 "약점에서 비롯되어 실제로 악용될 수 있는 결함"으로 설명합니다 [3]. 문을 안 잠그는 습관이 약점이라면, 도둑이 정말 열고 들어올 수 있는 우리 집 현관문이 취약점인 셈이에요. 🚪  

## 0x02. How CWE is Organized

> 1번부터 차례대로 읽으면 될 것 같지만..?

### 0x02 - 1. CWE-1 is Not a Weakness

"그럼 `CWE-1`부터 읽어볼까?" 하고 찾아보면 조금 당황스럽습니다. `CWE-1`의 이름은 `DEPRECATED: Location`, 즉 **더 이상 쓰지 않는 번호**거든요 [4]. 바로 다음 `CWE-2`는 약점이 아니라, 비슷한 약점을 모아둔 **묶음**입니다 [5]. 그 묶음을 열어보면 그제서야 `CWE-5`라는 진짜 약점이 나옵니다. 😅  

CWE 번호는 약점에만 붙는 것이 아니라서 그렇습니다. 2026년 12월에 나온 최신 버전 **CWE 5.1**에는 번호가 모두 1,479개 있는데, 속을 들여다보면 이렇습니다 [6].  

|종류|개수|쉽게 말하면|
|:---:|:---:|:---:|
|약점 (Weakness)|**957개**|진짜 실수! 이 시리즈의 주인공|
|묶음 (Grouping)|396개|비슷한 약점을 모아둔 서랍|
|보기 (View)|59개|목적에 맞게 골라 보는 책갈피|
|폐기 (Deprecated)|67개|이제 쓰지 않는 번호|

(약점 957개에는 약점 여러 개가 이어지거나 겹쳐서 생기는 `체인(Chain)`과 `복합(Composite)` 항목도 포함되어 있습니다.)  

묶음은 예전 버전까지 `카테고리(Category)`라고 불렸습니다. 그래서 다른 글에서 CWE 카테고리라는 말을 보시면 같은 것이라고 생각하시면 됩니다!  

### 0x02 - 2. The Family Tree

957개의 약점은 그냥 나열된 것이 아니라 **가족 관계**로 연결되어 있습니다. 동물을 "동물 👉 포유류 👉 개 👉 진돗개"처럼 점점 자세하게 나누는 것과 똑같아요! 🐶  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1O3XDvfIQysGo7X4fLl1OWfzFa42B0kF5" alt="cwe_tree"></p>

- `Pillar(기둥)` 👉 가장 큰 덩어리입니다. 너무 넓어서 이것만으로는 무슨 실수인지 알기 어려워요.
- `Class(클래스)` 👉 조금 좁혀졌지만, 아직 특정 언어나 기술에 묶이지 않은 설명입니다.
- `Base(베이스)` 👉 어떻게 찾고 막을지 떠올릴 수 있을 만큼 구체적입니다.
- `Variant(변종)` 👉 특정 언어나 기술, 상황에만 해당하는 가장 자세한 설명입니다.

그림에서 `CWE-119`와 `CWE-787`은 둘 다 메모리를 잘못 건드리는 실수입니다. 그런데 CWE는 실제 취약점에 번호를 붙일 때 `CWE-119` 같은 넓은 번호는 **권하지 않는다(Discouraged)** 고 표시해두었습니다 [7]. 진단서에 "어딘가 아픔"이라고만 적으면 치료할 수 없듯이, 원인에 가장 가까운 번호를 골라야 고치는 방법도 보이기 때문이죠! 🩺  

## 0x03. CWE Top 25 (2026)

> 957개 중에 제일 무서운 녀석들은?

957개를 다 외울 필요는 당연히 없습니다. MITRE는 해마다 실제 취약점 데이터를 분석해서 `CWE Top 25`를 발표하는데요, 2026년 순위는 12월 16일에 나왔습니다. 2025년 10월부터 1년 동안의 CVE 81,550개를 분석했고, 올해 처음으로 **실제로 공격에 쓰였는지**까지 점수에 넣었습니다 [8].  

|순위|번호|쉽게 말하면|작년 순위|
|:---:|:---:|:---:|:---:|
|1|CWE-79|웹 페이지에 악성 스크립트 끼워넣기 (XSS)|1|
|2|CWE-78|운영체제 명령어 끼워넣기|9|
|3|CWE-89|데이터베이스 명령어 끼워넣기 (SQL 인젝션)|2|
|4|CWE-306|중요한 기능인데 로그인 확인이 없음|21|
|5|CWE-284|접근 통제가 잘못됨|19|
|6|CWE-94|외부 입력으로 코드가 만들어져 실행됨|10|
|7|CWE-22|`../`로 엉뚱한 폴더 들여다보기|6|
|8|CWE-502|믿을 수 없는 데이터를 객체로 되살리기|15|
|9|CWE-416|반납한 메모리를 다시 사용하기|7|
|10|CWE-862|권한 확인이 아예 없음|4|

위 표는 10위까지만 옮긴 것입니다 [9]. 눈에 띄는 것은 `CWE-306`이에요. 작년 21위에서 **4위**로 껑충 뛰었습니다! 어려운 해킹 기술이 아니라 "중요한 문인데 신분증 검사를 깜빡했다"는 실수가 이렇게 위에 있다는 점, 조금 무섭지 않나요? 😱 (다만 올해는 점수 계산 방식이 바뀌었기 때문에, 순위가 오른 것이 꼭 "사고가 그만큼 늘었다"는 뜻은 아닙니다!)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"나는 개발자가 아닌데 CWE를 알아야 할까?" 싶으실 수도 있습니다. 하지만 CWE는 보안 담당자, 심사 준비를 하는 사람, 제품을 사는 사람 모두에게 **공통 언어**가 되어줍니다. <br><br>
"보안에 문제가 있어요"라는 보고서와 "`CWE-306`, 진단 기능에 인증이 없습니다"라는 보고서를 비교해보세요. 두 번째 보고서를 받으면 무엇이 잘못됐는지, CWE 페이지에서 어떤 대책을 찾아보면 되는지까지 바로 알 수 있죠. <br>
👉 앞으로 보안 뉴스나 점검 보고서에서 `CWE-숫자`를 만나면 그냥 지나치지 말고 한 번 찾아보세요. 사건이 아니라 **원인**이 보이기 시작합니다! 🔍

</div>

## 0x04. How This Series Works

> 앞으로의 여행 계획! 🗺️

이 시리즈에서는 CWE 5.1을 기준으로 약점을 **번호 순서대로, 한 편에 20개 정도씩** 만나볼 예정입니다. 항목마다 이런 것들을 이야기할 거예요.  

- **무슨 실수일까?** 👉 전문용어 없이, 생활 속 비유로!
- **왜 위험할까?** 👉 공격자가 무엇을 할 수 있게 되는지!
- **어떻게 막을까?** 👉 바로 떠올릴 수 있는 대책!

유명하거나 중요한 약점은 코드와 실제 사건까지 더 깊게 들여다보고, 폐기된 번호는 "왜 사라졌는지"만 짧게 짚고 넘어가겠습니다.  

## 0x05. Conclusion

이번 포스팅에서는 `CWE`가 무엇인지 알아보았습니다! 정리해보면 다음과 같습니다.  

- CWE는 약점에 번호를 붙인 **실수 사전**! 📖
- CWE는 **실수의 종류**, CVE는 **실제 사건 하나**!
- 번호 1,479개 중에 진짜 약점은 **957개**! `CWE-1`은 폐기된 번호!
- Pillar 👉 Class 👉 Base 👉 Variant 순서로 점점 자세해진다!
- 2026년 1위는 이번에도 `CWE-79`, 그리고 `CWE-306`이 4위로 급상승! 📈

긴 여행의 첫걸음을 떼신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅부터는 본격적으로 약점을 하나씩 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] MITRE, "CWE History," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/about/history.html<br>
[2] MITRE, "CWE-125: Out-of-bounds Read," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/125.html<br>
[3] MITRE, "CWE Glossary," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/documents/glossary/index.html<br>
[4] MITRE, "CWE-1: DEPRECATED: Location," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/1.html<br>
[5] MITRE, "CWE-2: 7PK - Environment," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/2.html<br>
[6] MITRE, "Differences between Version 5.0 and Version 5.1," *Common Weakness Enumeration*, Dec. 16, 2026. [Online]. Available: https://cwe.mitre.org/data/reports/diff_reports/latest.html<br>
[7] MITRE, "CWE-119: Improper Restriction of Operations within the Bounds of a Memory Buffer," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/119.html<br>
[8] MITRE, "News & Events - 2026 Archive," *Common Weakness Enumeration*, Dec. 16, 2026. [Online]. Available: https://cwe.mitre.org/news/archives/news2026.html<br>
[9] MITRE, "2026 CWE Top 25 Most Dangerous Software Weaknesses," *Common Weakness Enumeration*, Dec. 16, 2026. [Online]. Available: https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html

</div>
