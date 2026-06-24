# 엔딩와이즈 — 모듈형 웹사이트 구조 (EndingWise)

## 📁 디렉토리 구조

```
endingwise/
├── index.html              ← 메인 페이지 (섹션 로더 역할만)
├── assets/
│   ├── css/style.css       ← 디자인 시스템 (디자인 토큰 + 모든 섹션 스타일)
│   └── js/main.js          ← 섹션 로더 + 인터랙션 처리
└── sections/               ← 26개 독립 모듈 (수정/관리 단위)
    ├── 01-topbar.html
    ├── 02-header.html
    ├── 03-notice.html
    ├── 04-hero.html
    ├── 05-trust-bar.html
    ├── 06-latest-ribbon.html
    ├── 07-cat-bar.html
    ├── 08-featured-articles.html
    ├── 09-latest-articles.html
    ├── 10-category-explore.html
    ├── 11-cost-dashboard.html
    ├── 12-main-sidebar.html
    ├── 13-timeline.html
    ├── 14-expert-columns.html
    ├── 15-comparison-table.html
    ├── 16-case-studies.html
    ├── 17-faq.html
    ├── 18-multimedia.html
    ├── 19-download-center.html
    ├── 20-consultation-calendar.html
    ├── 21-user-reviews.html
    ├── 22-newsletter.html
    ├── 23-partners.html
    ├── 24-comments-feed.html
    ├── 25-footer.html
    └── 26-floating-ui.html
```

## ✏️ 수정/관리 가이드

### "특정 섹션 하나만 고치고 싶어요"
→ `sections/XX-섹션이름.html` 파일 하나만 열어 수정하세요.
다른 파일은 건드릴 필요가 없습니다.

### "섹션 순서를 바꾸고 싶어요"
→ `index.html`에서 `<div id="section-XX">` 의 순서만 바꾸세요.
또는 `assets/js/main.js`의 `SECTION_FILES` 배열 순서를 바꿔도 동일 효과입니다.

### "새 섹션을 추가하고 싶어요"
1. `sections/27-새이름.html` 파일 작성
2. `index.html`에 `<div id="section-27"></div>` 추가
3. `assets/js/main.js`의 `SECTION_FILES` 배열에 `{ file: '27-새이름', container: 'section-27' }` 추가
4. `assets/css/style.css`에 새 섹션 스타일 추가

### "섹션을 삭제하고 싶어요"
→ `sections/`에서 해당 파일 삭제 + `index.html` 컨테이너 제거 + `main.js` 배열에서 제거

### "색상/디자인 토큰을 바꾸고 싶어요"
→ `assets/css/style.css` 상단의 `:root { --navy, --teal, --gold, --bg ... }` 부분만 수정하면 전체 사이트에 자동 반영됩니다.

## 🚀 로컬에서 실행하기

섹션 로더는 `fetch`를 사용하므로 **반드시 로컬 서버**로 실행해야 합니다.

```bash
cd endingwise/
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

또는 PHP/Node 등 어떤 정적 서버도 사용 가능합니다.

## 🔧 디자인 토큰

| 토큰 | 값 | 용도 |
|---|---|---|
| `--navy` | `#0D2340` | 메인 텍스트·헤더 |
| `--teal` | `#1A7A6E` | 액센트·CTA·링크 |
| `--gold` | `#C9A962` | 보조 액센트·별점 |
| `--slate` | `#4A5568` | 보조 텍스트 |
| `--cream` | `#FAF9F5` | 배경 |
| `--f-display` | `'Noto Serif KR', serif` | 제목 |
| `--f-body` | `'Pretendard', sans-serif` | 본문 |

## ✅ 검증 완료

- [x] 26개 섹션 fetch 100% 성공 (HTTP 200)
- [x] index.html 컨테이너 26개 정확 매칭
- [x] 모든 기존 인터랙션 유지 (카테고리 탭, FAQ, FAQ 아코디언, 검색)
- [x] 신규 인터랙션 추가 (지역 선택 비용 갱신, 행 hover, 응급 띠 닫기 등)
- [x] 반응형 스타일 (mobile, tablet, desktop)
- [x] 접근성 (details/summary 기본 아코디언, aria-label)

## 📊 콘텐츠 통계

| 섹션 | 콘텐츠 |
|---|---|
| 04 히어로 | 검색 + 태그 8개 + 신뢰통계 4개 |
| 07 카테고리 탭 | 12개 카테고리 |
| 09 최신 기사 | 6개 기사 |
| 10 카테고리 탐색 | 8개 분야별 타일 |
| 11 비용 대시보드 | 4개 비용 카드 + 막대 차트 6개 |
| 13 타임라인 | D+0 ~ D+90+ 7단계 |
| 14 전문가 칼럼 | 6명 전문가 칼럼 |
| 16 케이스 스터디 | 3건 실명 비공개 사례 |
| 17 FAQ | 10개 Q&A |
| 18 영상/팝캐스트 | 4개 멀티미디어 |
| 19 다운로드 | 6개 무료 자료 |
| 20 캘린더/이벤트 | 31일 캘린더 + 5건 이벤트 |
| 21 후기 | 4건 + 별점 4.9/5 |
| 23 파트너 | 22개 기관 (3그룹) |
| 24 댓글 | 5건 + 전문가 답변 1건 |
