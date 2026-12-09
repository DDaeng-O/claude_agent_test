# Changed Files

- `jeju-trip/index.html` (신규)
- `jeju-trip/style.css` (신규)
- `jeju-trip/script.js` (신규)

기존 파일(`agents/`, `skills/`, `pipeline/`)은 수정하지 않았습니다.

# Changes

## jeju-trip/index.html
- `lang="ko"`, `charset="utf-8"`, viewport meta, `<title>부모님과 함께하는 제주 2박 3일</title>`, `style.css` 링크, `script.js`를 `defer`로 로드.
- `<header>`: 제목, 한 줄 개요(2박 3일 · 렌터카 이동 · 하루 3곳 이하 · 걷기 적은 코스), 이동 방식 짧은 설명.
- `<nav aria-label>`: `#day1`, `#day2`, `#day3` 앵커 탭 3개(`.day-tab`).
- `<main>`: `<article id="dayN" class="day-card">` 3개.
  - `<h2>` "1일차 · 제주시·애월" / "2일차 · 서귀포" / "3일차 · 동부·공항 근처" (달력 날짜·요일 없음)
  - 요약 목록: 오늘의 권역, 숙소, 이동. 3일차에는 "오늘 가장 긴 이동: 서귀포 → 비자림 차로 약 1시간"을 강조 표시.
  - 시간대 블록 3개(`<section class="slot slot-morning|lunch|dinner">`). 각 블록에 `<h3>`(텍스트 라벨 아침/점심/저녁 + 장소명), 대략 시간, 설명 한두 문장, `<dl>`로 걷는 정도 / 부모님 배려 팁 / 다음 장소까지 이동 시간.
  - 장소는 spec Requirements 7번 목록 그대로이며, 식당은 "지역 + 메뉴" 형식으로만 적었습니다(상호 없음).
- `<footer>`: 공통 안내 4개(무리하지 않기, 수분·자외선, 운영시간·입장료·휴무일 방문 전 확인, 날씨가 나쁘면 실내 위주로 조정).

## jeju-trip/style.css
- CSS 변수로 색상·간격 정의, 시스템 폰트 스택.
- `html { font-size: 112.5% }`(18px), 나머지 크기는 rem. 줄간격 `body` 1.7, 제목 1.4.
- 시간대 라벨/장소명 1.2~1.25rem, 보조 텍스트(`.slot-info`) 0.95rem(약 17px).
- 모바일 우선 1열 grid, `@media (min-width: 900px)`에서 3열 grid + 최대 폭 80rem 가운데 정렬.
- 시간대별 라벨 배경색 구분(텍스트 라벨 병행).
- nav `position: sticky`, 탭 `min-height`/`min-width` 2.75rem(18px 기준 49.5px).
- 카드 `scroll-margin-top`, `a:focus-visible` 외곽선, `overflow-wrap: anywhere` + `word-break: keep-all`.
- `html { scroll-behavior: smooth }`, `prefers-reduced-motion: reduce`이면 `auto`.

## jeju-trip/script.js
- IIFE, `'use strict'`, 전역 변수 없음.
- 탭 클릭 시 `preventDefault` 후 `scrollIntoView`(reduced-motion이면 즉시 이동), `history.pushState`로 URL 해시 유지, 클릭한 탭에 즉시 `aria-current="true"` + `.is-current`.
- `IntersectionObserver`(rootMargin `-30% 0px -50% 0px`)로 보이는 카드를 감지해 현재 탭 강조. 현재 탭의 카드가 아직 보이면 유지하고, 아니면 문서 순서상 첫 번째로 보이는 카드의 탭을 강조. 미지원 환경에서는 강조 기능만 건너뜀.

# Reason

- spec.md의 Files 표에 정의된 3개 파일만 만들고, Requirements 1~17과 Implementation Plan 순서를 따랐습니다.
- 일정 콘텐츠는 모두 HTML에 직접 작성해 JS가 꺼져도 카드 3장이 보이고 탭 앵커가 동작합니다(Requirement 15, 16).
- 넓은 화면에서 카드 3장이 동시에 보이면 IntersectionObserver만으로는 항상 1일차가 강조되므로, 클릭한 탭을 바로 강조하고 그 카드가 보이는 동안 유지하도록 했습니다.

# Not Implemented

- spec 범위 밖 기능(인쇄 스타일, 대체 일정, 지도/날씨 API, 다크 모드, 저장 기능 등)은 넣지 않았습니다.
- 브라우저 확대 200% 상태는 자동 확인하지 않았습니다(고정 px 높이는 쓰지 않음).

# Notes

- 기본 확인(Playwright, chromium): 360px·390px·1280px 폭, JS 켬/끔.
  - 가로 스크롤 없음, 콘솔 오류 없음.
  - `body`/`p`/`li` 계산 글씨 크기 18px 이상, 페이지 전체 최소 17.1px(`.slot-info`).
  - 탭 크기 360px에서 102×56px, 1280px에서 174×56px.
  - 360px에서 카드 1열, 1280px에서 3열 배치.
  - JS 켬: 3일차 탭 클릭 시 해당 탭에 `aria-current="true"`, 해시 `#day3`, 카드 상단이 sticky nav 아래(약 90px)에 위치.
  - JS 끔: 2일차 앵커 클릭 시 `#day2`로 이동(카드 상단 약 90px).
- 외부 `http(s)://` `src`/`href` 없음.
- 일정 내 시각(예: 아침 10:00~11:30)과 이동 시간은 대략 값입니다. 3일차 아침 시각은 서귀포에서 약 1시간 이동을 고려해 "대략 10:00~11:30 (출발 09:00 무렵)"으로 적었습니다.
- **spec 확인 필요(구현은 spec대로 함)**: 1일차 숙소(제주시/애월) → 2일차 아침 천지연폭포(서귀포)도 실제로는 차로 약 1시간 걸리는 권역 간 이동입니다. spec은 "긴 이동은 3일차 아침 한 번뿐"이라고 정해 두어 2일차 카드에는 긴 이동 문구를 넣지 않았습니다. Planner/Reviewer 판단이 필요합니다.
- `aria-current`는 JS로만 붙으므로, 페이지를 처음 열었을 때 IntersectionObserver 콜백이 실행된 뒤 1일차 탭이 강조됩니다.
