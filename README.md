# Jae Lee — portfolio site

## 파일 구성
- `index.html` — Work 리스트 (첫 화면)
- `not-work.html` — Not Work Work 리스트
- `about.html` — About (소개, 경력, 수상, 연락처)
- `project.html` — 작업 상세 페이지 (모든 작업이 이 파일 하나로 보여짐)
- `data.js` — **작업 내용은 전부 여기서 수정** (제목, 연도, 클라이언트, 이미지, 글)
- `style.css` — 디자인
- `site.js` — 동작 (건드릴 필요 없음)

## 미리 보기
폴더를 압축 해제하고 `index.html`을 더블클릭하면 브라우저에서 열려요.

## 해야 할 일
1. `data.js`의 `resume: "#"`에 이력서 링크 넣기
2. Starbucks Now 대표 이미지(`cover`) 넣기
3. Not Work Work 작업 7개의 이미지와 글 채우기
4. You Are One of Us의 "Under the brim" 설명 쓰기
5. 아직 스퀘어스페이스 서버에서 불러오는 이미지(구독 해지 전에 교체):
   - Skip the Fantasy: 휴대폰 목업, 동화책 페이지 01~09
   - BIC: an-innovation-that-created
   - Tardy but Loved: copy
   - Blue Shield: 수상 배지 3개 (New York Festivals, Young Ones, Andy)
   - Heinzack the Morning: heinzack cover
   - Imagine if they chose: Untitled (4).gif, fifa

## 이미지 추가하는 법
`images/작업이름/` 폴더에 파일을 넣고, `data.js`에서 `"images/작업이름/파일이름.webp"`처럼 적으면 됩니다.
영상은 .mp4로 넣으면 자동재생됩니다.
