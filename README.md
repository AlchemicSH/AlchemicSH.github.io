# SoftTrack — 새 개인 웹사이트 🚀

이세한(Code S)의 CV + 사이버보안 블로그. [Astro](https://astro.build) 로 만든 정적 사이트라서
GitHub Pages 에 그대로 올릴 수 있어요. (배포 주소: https://www.softtrack.co.kr)

## 처음 한 번만

1. [Node.js](https://nodejs.org) **22 이상** 설치 (LTS 버전 추천)
2. 이 폴더에서 터미널(PowerShell)을 열고:

```powershell
npm install
```

## 매일 쓰는 명령어

| 명령어 | 하는 일 |
| --- | --- |
| `npm run dev` | 내 컴퓨터에서 미리보기 → 브라우저로 http://localhost:4321 접속. 파일을 고치면 바로 반영돼요 |
| `npm run build` | 실제 배포용 파일을 `dist/` 폴더에 만들어요 |
| `npm run preview` | 방금 build 한 결과를 미리보기 |

## 폴더 구조 (어디를 고치면 되나요?)

```
C:\My Website
├─ public/                 그대로 복사되는 파일 (사진, 파비콘, CNAME)
├─ src/
│  ├─ consts.ts            ★ 사이트 이름, 메뉴, SNS 링크, 홈 타이핑 문구
│  ├─ data/
│  │  ├─ cv.ts             ★ 경력 / 학력 / 기술
│  │  ├─ publications.json ★ 논문·특허·수상·뉴스 (기존 CV 사이트에서 옮겨옴)
│  │  └─ projects.ts       ★ 프로젝트 카드
│  ├─ content/blog/        ★ 블로그 글 (.md 파일 하나 = 글 하나)
│  ├─ components/          터미널, 검색창, 헤더 같은 부품
│  ├─ layouts/             페이지 공통 틀
│  ├─ pages/               주소별 페이지 (index = 홈, about, blog, projects, 404)
│  └─ styles/global.css    색상·글꼴 (맨 위 :root 변수만 바꿔도 분위기가 바뀌어요)
└─ deploy/github-pages-deploy.yml  자동 배포 설정 (배포할 때 .github/workflows/ 로 옮겨요)
```

## 인터랙티브 기능

- 🖥️ 홈 화면 **미니 터미널** — `help`, `whoami`, `cd about`, `blog`, `scan` … (Tab 자동완성, ↑↓ 기록)
- 🕸️ 마우스에 반응하는 **네트워크 파티클 배경**
- ⌨️ 어디서든 **Ctrl + K** 빠른 검색
- 🌗 밝은 / 어두운 테마 (기억됨)
- 🔎 About 페이지 **논문 검색 · 연도 필터 · 1저자만 보기**, 경력/학력 탭, CV 인쇄
- 📝 블로그: 카테고리 필터, 태그, 목차(현재 위치 강조), 코드 복사 버튼, 읽기 진행 막대, RSS

## 나중에 GitHub Pages 로 배포할 때

1. `deploy/github-pages-deploy.yml` 파일을 `.github/workflows/deploy.yml` 로 옮기고, 저장소에 이 폴더를 push
2. 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 변경
3. 커스텀 도메인은 `public/CNAME` (www.softtrack.co.kr) 로 이미 설정돼 있어요
