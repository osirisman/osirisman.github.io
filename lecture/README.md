# 강의 촬영 홈페이지 (메인 페이지 · 시안 B 최종)

강의 영상 촬영 · 편집 · 강의교안(PPT) 디자인 서비스 홈페이지의 메인 페이지입니다.
GitHub 저장소 `osirisman.github.io`의 `lecture/` 폴더에 있으며, https://osirisman.github.io/lecture/ 에서 열립니다.
상담 폼은 Web3Forms로 실제 전송됩니다(접수 키: `js/config.js`의 `web3formsKey`).

## 폴더 구조

```
20261103_lectureWEB/
├─ index.html          메인 페이지 (화면 구성)
├─ css/style.css       디자인 (색상, 글꼴, 배치)
├─ js/config.js        ★ 회사 정보 · 가격표 — 정보가 바뀌면 여기만 수정
├─ js/main.js          화면 동작 (정보 채우기, 가격표 출력, 위로 가기 버튼)
├─ images/             실제 사진 · PPT 이미지를 넣을 폴더
├─ .vscode/            VS Code 추천 확장 설정
└─ README.md           이 안내 문서
```

## 1. VS Code에서 열기

1. VS Code 실행 → **파일 > 폴더 열기** → `D:\Claude\20261103_lectureWEB` 선택
2. 오른쪽 아래에 "추천 확장을 설치하시겠습니까?"가 뜨면 **설치** (Live Server)
3. 왼쪽 탐색기에서 `index.html` 우클릭 → **Open with Live Server**
   → 브라우저가 열리고, 파일을 저장할 때마다 화면이 자동으로 새로고침됩니다.

> Live Server 없이 `index.html`을 더블클릭해도 화면은 보입니다.

## 2. 자주 바꾸는 내용

| 바꿀 내용 | 수정할 파일 | 위치 |
|---|---|---|
| 회사명, 대표자, 전화, 이메일, 주소, 사업자등록번호 | `js/config.js` | `window.SITE` |
| 가격, 단위, 설명, 업데이트 날짜 | `js/config.js` | `window.PRICING` |
| 문장(소개, 촬영 준비 단계 등) | `index.html` | 해당 섹션 |
| 색상 | `css/style.css` | 맨 위 `:root` |

- 가격이 정해지면 `price: null`을 숫자로 바꾸세요. 예: `price: 150000` → 화면에 `₩ 150,000`으로 표시됩니다.
- `[대괄호]`로 표시된 값은 모두 미정 정보입니다.

## 3. 아직 남은 작업 (다음 단계)

- [x] 상담 폼 실제 구현 (Web3Forms 전송, 필수 칸 확인, 개인정보 동의, 숨은 칸 스팸 방지)
- [ ] 개인정보 보관 기간 확정 후 폼 아래 안내 문구의 [보관 기간 확정 예정] 교체
- [ ] 첫 화면 배경 사진 또는 영상, 촬영 현장 · 편집 과정 사진, 실제 PPT 전후 이미지를 `images/`에 넣고 교체
- [ ] 회사소개, 포트폴리오, 촬영 준비, 가격 안내 상세 페이지
- [ ] 모바일 메뉴(☰) 열기 동작
- [ ] 개인정보처리방침 페이지
- [ ] 검색엔진용 설명(meta description) 등

## 4. GitHub에 올리기

처음 한 번만 준비합니다.

1. [Git](https://git-scm.com/download/win) 설치
2. GitHub 웹사이트에서 **New repository** → 이름 입력(예: `lectureWEB`)
   → README · .gitignore 추가 옵션은 **체크하지 않고** 생성
3. VS Code에서 **터미널 > 새 터미널**을 열고 아래를 순서대로 입력
   (`저장소주소`는 GitHub 저장소 화면의 HTTPS 주소)

```bash
git init
git add .
git commit -m "메인 페이지 디자인 확정본"
git branch -M main
git remote add origin 저장소주소
git push -u origin main
```

이후 수정할 때마다:

```bash
git add .
git commit -m "무엇을 바꿨는지 짧게"
git push
```

> VS Code 왼쪽의 **소스 제어** 아이콘에서 버튼으로도 같은 작업을 할 수 있습니다.

### 올리면 안 되는 것
비밀번호, 개인 연락처 목록, 고객 정보, 비공개 강의 영상·교안 원본은 저장소에 넣지 마세요.
GitHub 저장소가 공개(Public)이면 누구나 볼 수 있습니다.
