# LoginScreen — Figma 소스와 토큰 매핑

목적 3의 산출물 ①. Figma 소스 확정과 토큰 매핑 근거만 담는다.

> **상태: 구현 완료.** `LoginScreen.tsx` · `LoginScreen.stories.tsx` 가 내려가 있다.
> 검증 결과는 맨 아래 [검증](#검증) 절 참조.

## Figma 소스

| 항목 | 값 |
|---|---|
| URL | <https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27818-7071> |
| fileKey | `rhdrkQAD0hQjN2rL0QEvjy` |
| 프레임 | `27818:7071` — `page/Login` 402×874 |
| 추출 | `get_metadata` · `get_screenshot` · `get_design_context` · `get_variable_defs` (2026-08-27) |

## 노드 구조 → 컴포넌트 매핑

**새로 만든 시각 컴포넌트는 없다.** 인스턴스 7종이 `src/components` 의 기존 컴포넌트와
1:1 로 맞는다.

```
FRAME 27818:7071  "page/Login"  402×874
├─ 27818:7072  OSBar/TopNavigation      402×62   → OSBarTopNavigation
├─ 27818:7073  Header                   402×56   → Header (title="" hasTitle={false})
├─ 27818:7074  Contents                 402×580  → (레이아웃 프레임, flex-1)
│  ├─ 27818:7075  TextSetTitle          360×72   → TextSetTitle
│  └─ 27818:7076  Fields                362×305  → (레이아웃 프레임)
│     ├─ 27818:7077  TextField/Text     362×115  → TextFieldText (supporting 있음)
│     └─ 27818:7078  TextField/Password 362×86   → TextFieldPassword (supporting 없음)
├─ 27818:7079  Bottom                   402×142  → (레이아웃 프레임)
│  ├─ 27818:7080  Text Button           402×59   → (레이아웃 프레임)
│  │  └─ 27818:7081  TextButton         141×19   → TextButton
│  └─ 27818:7149 → 27818:7150  CTA      402×83   → (레이아웃 프레임)
│     ├─ 27818:7151  Button             177×55   → Button variant="filled-secondary"
│     └─ 27818:7152  Button             177×55   → Button variant="filled-primary"
└─ 27818:7084  OSBar/BottomNavigation   402×34   → OSBarBottomNavigation
```

이 파일이 직접 그리는 것은 **레이아웃 프레임 4개**(`Contents`·`Fields`·`Bottom`·`CTA`)뿐이고,
그 프레임들이 갖는 시각 값은 패딩·간격뿐이다.

## 값의 출처 — `불명` 0건

`get_variable_defs`(27818:7071) 는 `Header.design.md` 등 기존 컴포넌트가 이미 매핑한
변수 집합과 겹친다(`bg/secondary` · `spacing/*` · `text/*` · `button/*` 등). 이 화면이
새로 쓰는 레이아웃 값은 다음 4개뿐이고 전부 **기존 토큰**으로 덮인다.

| Figma 값 | 위치 | 출처 | 토큰 | 판정 |
|---|---|---|---|---|
| padding-top 40 · left/right 20 | `Contents` 27818:7074 | 레이어 실측 (변수 바인딩 없음) | `--spacing-40` · `--spacing-20` | 재사용 → `pt-40 px-20` |
| padding-top 64 · gap 40 | `Fields` 27818:7076 | 레이어 실측 | `--spacing-64` · `--spacing-40` | 재사용 → `pt-64 gap-40` |
| padding-y 20 | `Text Button` 27818:7080 | 레이어 실측 | `--spacing-20` | 재사용 → `py-20` |
| padding 8·20·20 · gap 8 | `CTA` 27818:7150 | 레이어 실측 | `--spacing-8` · `--spacing-20` | 재사용 → `pt-8 px-20 pb-20 gap-8` |

`spacing.tokens.css` 의 기존 주석이 이 화면을 이미 지목한다 — `--spacing-40` *"콘텐츠
시작 여백 · 필드 간 간격"*, `--spacing-64` *"타이틀 ↔ 입력 영역 간격"*, `--spacing-8`
*"CTA 상단 여백 · 버튼 간격"*, `--spacing-20` *"페이지 좌우 마진 · CTA 하단"*.
**새로 추가한 토큰은 없다.** `불명` 0건.

### 토큰이 아닌 클래스

| 클래스 | 왜 토큰이 아닌가 |
|---|---|
| `min-h-dvh` | 뷰포트 상대 단위. 874 는 기기 화면 높이라 컴포넌트가 정할 값이 아니다. `App.tsx` 가 이미 쓰는 방식 |
| `flex-1` (`Contents`) | Figma 높이 580 = 874 − (62+56+142+34) 의 나머지. 제약이 아니라 배분 결과 |
| `flex-1` (Button ×2) | `get_design_context(27818:7079)` 가 두 Button 인스턴스에 `flex-grow:1 flex-shrink:0 flex-basis:0` 을 방출한다. 추정이 아니다 |
| `flex` `flex-col` `w-full` `items-*` `justify-*` | 레이아웃 동작. 시각 값이 아니다 |

## 아이디 라벨의 `*` 가 꺼진 근거

`TextFieldText.design.md` 가 이미 정리한 사실이다. `27818:7077` 의 라벨 content
(`I27818:7077;13:2201;35:14371`) 안에 텍스트 노드가 하나(`35:14372`)뿐이라 필수 표시
(`35:14373`)가 없다. 같은 화면의 `27818:7078`(비밀번호)에는 둘 다 있다. 그래서
`TextFieldText` 에는 `required={false}` 를 넘기고, `TextFieldPassword` 는 기본값
`true` 를 그대로 둔다.

## FR-1.5(하단 도움말)는 아이디 필드에만 있다 — Figma 실측

`get_metadata` 기준 아이디 인스턴스(27818:7077) 높이 **115**, 비밀번호
인스턴스(27818:7078) 높이 **86**. 차이는 아이디 쪽에만 있는
`TextFieldSlot/Bottom/Items`(`TextFieldTextSet`, 문구 "도움말 메세지") 단이다.
`get_screenshot` 에도 아이디 필드 아래에만 회색 도움말 문구가 보이고, 비밀번호
필드 아래에는 아무것도 없다. 그래서 `supporting="도움말 메세지"` 를 아이디
필드에만 넘겼다 — 비밀번호 필드에 같은 것을 추가하면 Figma에 없는 것을
지어내는 것이 된다 (원칙 1). PRD FR-1.5 가 요구하는 "입력 필드 하단 도움말
메시지 영역"은 Figma에 실재하는 경우(아이디)에만 반영했다.

## FR-1.1 · FR-1.2 — 이미 만족된다, 추가 코드 없음

- **FR-1.1**(아이디 필드 영문/숫자/특수문자 허용): `<input type="text">` 는 기본으로
  모든 문자를 허용한다. 허용 범위를 좁히는 제약(예: `pattern`)을 추가하지 않았다 —
  추가하면 오히려 "허용" 요구를 위반한다.
- **FR-1.2**(비밀번호 마스킹 · 보기/숨기기 토글 GR-2.3): `TextFieldPassword` 가 입력
  모드에서 `type="password"` 를 기본으로 걸고 `visibility`/`visibilityOff` 토글도
  이미 갖고 있다(Wave 3 산출물). 그대로 재사용했다 (원칙 2).

## FR-1.3 — 두 필드 모두 입력된 경우에만 로그인 버튼 활성화

`id`·`password` 를 이 컴포넌트가 `useState` 로 들고 있고, 로그인 `Button` 의
`isDisabled` 를 `id === '' || password === ''` 로 계산한다. Figma 노드 자체에는
버튼의 활성/비활성을 가르는 별도 variant 가 없지만(`Button` 세트의 `isDisabled` 축을
그대로 쓴다), 이 조건은 PRD 가 참고 요구사항으로 명시했고 화면의 실제 기능이라
반영했다. 새 토큰·새 시각 variant 는 만들지 않았다 — `isDisabled=true` 는 이미
`Button.tsx` 에 있는 기존 축이다.

## 뒤로가기 · 아이디·비밀번호 찾기는 상호작용을 넣지 않았다

`Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
아이콘으로 남는다(`Header.tsx` 자체 문서). `TextButton` 도 `onClick` 을 받을 수
있지만 이 화면에서는 넘기지 않았다. 두 자리 모두 Figma 에 이동 대상을 정하는
프로토타입 연결이 없고, 이번 요청 범위에도 그 동작을 정하는 지시가 없다 — 지어내지
않았다 (원칙 1). 요청 범위는 "포함"(시각적 존재)이지 동작 지정이 아니다.

## 넘긴 props

| 컴포넌트 | props | Figma 근거 |
|---|---|---|
| `OSBarTopNavigation` | 없음 (기본값) | `transparent=false, onFrameHigh=false` |
| `Header` | `title="" hasTitle={false}` | `get_design_context(27818:7073)` 가 `hasTitle={false}` 로 방출 |
| `TextSetTitle` | `title` (2줄) | `size` 생략 — 세트 기본값 `xl`. 방출된 타이포가 `font/display/medium-strong` = `xl` 값과 일치. `description` 없음 |
| `TextFieldText` | `label="아이디" required={false} supporting="도움말 메세지" input onClear` | 위 "아이디 라벨" · "FR-1.5" 절 참조 |
| `TextFieldPassword` | `label="비밀번호" input onClear` | `*` 있음 → `required` 기본값 그대로. `supporting` 없음 (위 FR-1.5 절) |
| `TextButton` | `children` | `color` 기본값 `secondary` = 방출된 `text/secondary` |
| `Button` ×2 | `variant`, `className="flex-1"`, (로그인만) `isDisabled` | `hierarchy=secondary`/`primary` + flex-grow 1 · basis 0 |
| `OSBarBottomNavigation` | 없음 (기본값) | 위와 같음 |

## 필요하지만 없는 토큰

없음. 이 화면의 레이아웃 값 전부가 기존 토큰으로 덮인다.

## 불명확한 값

없음. PRD FR-1.5(하단 도움말)는 Figma 노드와 실제로 일치하는 부분(아이디 필드)만
반영했고, 일치하지 않는 부분(비밀번호 필드에는 없음)은 Figma 를 따랐다.

## 검증

| 항목 | 결과 |
|---|---|
| `npm run typecheck` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| `npm run build` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| 스크린샷 대조 | `get_screenshot`(27818:7071) 과 구성 요소·간격·문구 1:1 대조 — 상태바 → 헤더(타이틀 없음, 뒤로가기만) → 타이틀 2줄 → 아이디 필드(도움말 포함) → 비밀번호 필드(마스킹, 눈 아이콘) → "아이디 · 비밀번호 찾기" → 회원가입/로그인 버튼 → 홈 인디케이터. 일치 |
