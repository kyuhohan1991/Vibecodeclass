# SignUpScreen — Figma 소스와 토큰 매핑

목적 3의 산출물 ①. Figma 소스 확정과 토큰 매핑 근거만 담는다.

> **상태: 구현 완료.** `SignUpScreen.tsx` · `SignUpScreen.stories.tsx` 가 내려가 있다.
> 검증 결과는 맨 아래 [검증](#검증) 절 참조.

## Figma 소스

| 항목 | 값 |
|---|---|
| URL | <https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27821-7158> |
| fileKey | `rhdrkQAD0hQjN2rL0QEvjy` |
| 프레임 | `27821:7158` — 레이어명 `page/Login/SignIn` 402×874 |
| 추출 | `get_metadata` · `get_screenshot` · `get_design_context` · `get_variable_defs` (2026-08-27) |

## 레이어 이름과 실제 내용이 다르다 — 확인 결과

요청에 첨부된 주의사항대로, 구현 전에 `get_metadata` → `get_screenshot` 으로 노드 내용을
먼저 확인했다. 레이어 이름은 `page/Login/SignIn` 이지만 **실측 내용은 회원가입 화면이다.**

| 확인 항목 | 실측값 | 판정 |
|---|---|---|
| 타이틀(`TextSetTitle`, 27821:7162) | "회원가입" | PRD Screen 2 타이틀과 일치 |
| 아이디 필드 라벨·플레이스홀더 | "아이디" / "아이디를 입력해 주세요" | PRD 요구사항과 문자 단위 일치 |
| 비밀번호 필드 | 라벨 "비밀번호" + `*`, 마스킹(`● ● ● ● ● ●`), `visibilityOff` 아이콘 | PRD "필수 표시·마스킹" 과 일치 |
| CTA 버튼 문구 | "회원가입" (버튼 1개만 존재, 로그인 화면의 "아이디·비밀번호 찾기" 링크 없음) | PRD "회원가입 버튼 — Primary CTA" 와 일치 |

**결론: 이 노드는 실제로 회원가입 화면이 맞다.** `불명` 없이 구현을 진행했다.

## 노드 구조 → 컴포넌트 매핑

**새로 만든 시각 컴포넌트는 없다.** 인스턴스 6종이 `src/components` 의 기존 컴포넌트와
1:1 로 맞는다. `LoginScreen`(27818:7071)과 레이아웃 구조가 거의 같다.

```
FRAME 27821:7158  "page/Login/SignIn"  402×874
├─ 27821:7159  OSBar/TopNavigation      402×62   → OSBarTopNavigation
├─ 27821:7160  Header                   402×56   → Header (title="" hasTitle={false})
├─ 27821:7161  Contents                 402×639  → (레이아웃 프레임, flex-1)
│  ├─ 27821:7162  TextSetTitle          360×36   → TextSetTitle (1줄 "회원가입")
│  └─ 27821:7163  Fields                362×276  → (레이아웃 프레임)
│     ├─ 27821:7164  TextField/Text     362×86   → TextFieldText (supporting 없음 — 아래 참조)
│     └─ 27821:7165  TextField/Password 362×86   → TextFieldPassword
├─ 27821:7166 → 7169 → CTA 27821:7170   402×83   → (레이아웃 프레임, 버튼 1개만)
│  └─ 27821:7171  Button                362×55   → Button variant="filled-secondary"
└─ 27821:7173  OSBar/BottomNavigation   402×34   → OSBarBottomNavigation
```

이 파일이 직접 그리는 것은 **레이아웃 프레임**(`Contents`·`Fields`·`Bottom`·`CTA`)뿐이고,
그 프레임들이 갖는 시각 값은 패딩·간격뿐이다.

`LoginScreen` 과 다른 점은 둘뿐이다.

1. 타이틀이 2줄("아이디와 비밀번호를\n입력해 주세요")이 아니라 1줄("회원가입")이다 —
   내용 차이이지 컴포넌트 속성 차이가 아니다.
2. `Bottom` 에 버튼이 1개("회원가입")뿐이고, "아이디·비밀번호 찾기" `TextButton` 단과
   "회원가입"(보조) 버튼이 없다. `get_metadata` 로 확인했다 — 이 화면의 `Bottom`
   (27821:7166) 은 `CTA` 프레임 하나만 갖고, `LoginScreen` 의 `Bottom`(27818:7079) 처럼
   `Text Button` 자식이 없다.

## 값의 출처 — `불명` 0건

이 화면이 새로 쓰는 레이아웃 값은 다음 3개이고, 전부 `LoginScreen` 이 이미 검증한
**기존 토큰**과 같은 Figma 변수에서 나온다.

| Figma 값 | 위치 | 출처 | 토큰 | 판정 |
|---|---|---|---|---|
| padding-top 40 · left/right 20 | `Contents` 27821:7161 | 레이어 실측 (변수 바인딩 없음, `LoginScreen` Contents 와 동일값) | `--spacing-40` · `--spacing-20` | 재사용 → `pt-40 px-20` |
| padding-top 64 · gap 40 | `Fields` 27821:7163 | 레이어 실측 (`LoginScreen` Fields 와 동일값) | `--spacing-64` · `--spacing-40` | 재사용 → `pt-64 gap-40` |
| padding-top 8 · left/right 20 · bottom 20 | `CTA` 27821:7170 | 레이어 실측 (`LoginScreen` CTA 와 동일값) | `--spacing-8` · `--spacing-20` | 재사용 → `pt-8 px-20 pb-20` |

**새로 추가한 토큰은 없다.** `불명` 0건.

### 토큰이 아닌 클래스

| 클래스 | 왜 토큰이 아닌가 |
|---|---|
| `min-h-dvh` | 뷰포트 상대 단위. `LoginScreen` 과 같은 처리 |
| `flex-1` (`Contents`) | 나머지 높이를 채우는 배분 결과. 제약이 아니다 |
| `flex-1` (Button) | `get_design_context(27821:7170)` 가 Button 인스턴스에 `flex-grow:1 flex-shrink:0 flex-basis:0` 을 방출한다. 추정이 아니다 |
| `flex` `flex-col` `w-full` `items-*` | 레이아웃 동작. 시각 값이 아니다 |

## 아이디 라벨의 `*` 가 꺼진 근거 · 비밀번호는 켜진 근거

`get_design_context(27821:7164)` 의 라벨 content(`I27821:7164;13:2201;35:14371`) 안에
텍스트 노드가 하나(`…;35:14372` "아이디")뿐이라 필수 표시가 없다. `get_design_context
(27821:7165)` 의 라벨 content(`I27821:7165;13:2180;35:14371`) 는 텍스트 노드가 둘
("비밀번호" + `text/brand` 색의 "*")이다. `TextFieldText.design.md` · `TextFieldPassword.design.md`
가 이미 정리한 축과 같은 판단이라 `required={false}` / 기본값 `true` 를 그대로 적용했다.

## FR-2.1 — 아이디 중복 실시간 검증은 표시 자리만 연다

`get_metadata` 기준 이 화면의 아이디 인스턴스(27821:7164) 높이는 **86** 이다.
`LoginScreen` 의 아이디 인스턴스(27818:7077, 도움말 있음)는 높이 **115** 였다. 차이가
없다는 것은 이 화면의 아이디 필드에 `TextFieldSlot/Bottom/Items`(도움말 단)이 **없다**는
뜻이고, `get_screenshot` 에도 아이디 필드 아래에 아무 문구가 없다.

요청 지시대로 실제 중복 검증 API 호출은 넣지 않았다 — 지어낸 API 연동은 원칙 1 위반이다.
대신 `idSupportingText` prop 을 열어 `TextFieldText.supporting` 으로 그대로 넘긴다.
넘기지 않으면 Figma 기본 상태(도움말 없음)와 같은 렌더 결과다.

`TextFieldText.isError` 로 빨간 테두리까지 켜는 것은 하지 않았다. `TextFieldText.tsx`
의 타입(`DisabledAndError`)이 이미 명시하듯, Figma 세트에서 `isError=true` 는
`isDisabled=true` 와만 짝지어진 조합(`13:2204`)으로 존재하고, "입력 가능한 채로 에러
테두리만 켜진" variant 는 Figma 에 없다. 실시간 중복 검증은 본질적으로 필드가 계속
입력 가능해야 하므로 이 짝을 강제로 맞추면(`isDisabled=true`) 필드가 회색으로 잠겨
버려 요구사항과 반대 결과가 난다. 없는 조합을 지어내는 대신, 문구만 바꾸는 슬롯으로
남겨두고 이 판단을 여기에 기록한다 (원칙 1).

## FR-2.2(비밀번호 보안 강도 가이드)는 넣지 않았다

`get_design_context(27821:7165)` 와 `get_screenshot` 어디에도 강도 게이지·안내 문구가
없다. `TextField/Password` 인스턴스는 라벨·마스킹 입력줄·표시전환 아이콘뿐이고 하단
보조 문구 단 자체가 없다(`supporting` 슬롯 미사용, 높이 86 = 도움말 없는 값과 동일).
지시대로 "Figma 에 실제로 있는 경우에만 구현" 하므로 추가하지 않았다 (원칙 1).

## FR-2.3 — 두 필드 모두 입력된 경우에만 CTA 버튼 활성화

`id`·`password` 를 이 컴포넌트가 `useState` 로 들고 있고, 회원가입 `Button` 의
`isDisabled` 를 `id === '' || password === ''` 로 계산한다. `LoginScreen` 의 FR-1.3
처리와 동일한 판단이다. Figma 노드 자체에는 활성/비활성을 가르는 별도 variant 가 없지만
(`Button` 세트의 기존 `isDisabled` 축을 그대로 쓴다), PRD 가 참고 요구사항으로 명시했다.

## FR-2.4 — 완료 후 이동은 이 컴포넌트가 하지 않는다

`onSignUpComplete(id, password)` 콜백만 부른다. 실제 약관 동의 화면으로의 라우팅은
호출부의 책임이다 — `LoginScreen.onLoginClick` 과 동일한 패턴(원칙 2, 재사용). Figma
에 이 버튼의 이동 대상을 정하는 프로토타입 연결도 없다.

## 뒤로가기는 상호작용을 넣지 않았다

`Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
아이콘으로 남는다(`Header.tsx` 자체 문서). Figma 에 이 화면 뒤로가기의 이동 대상을
정하는 프로토타입 연결이 없고, 이번 요청 범위(PRD Screen 2 UI 목록의 "뒤로가기 버튼
포함")도 시각적 존재를 요구할 뿐 동작을 지정하지 않는다 — 지어내지 않았다 (원칙 1).

## 넘긴 props

| 컴포넌트 | props | Figma 근거 |
|---|---|---|
| `OSBarTopNavigation` | 없음 (기본값) | `transparent=false, onFrameHigh=false` |
| `Header` | `title="" hasTitle={false}` | `get_design_context(27821:7160)` 가 `hasTitle={false}` 로 방출 |
| `TextSetTitle` | `title="회원가입"` | `size` 생략 — 세트 기본값 `xl`. 방출된 타이포가 `font/display/medium-strong` = `xl` 값과 일치. `description` 없음 |
| `TextFieldText` | `label="아이디" required={false} supporting={idSupportingText} input onClear` | 위 "아이디 라벨" · "FR-2.1" 절 참조 |
| `TextFieldPassword` | `label="비밀번호" input onClear` | `*` 있음 → `required` 기본값 그대로. `supporting` 없음 (FR-2.2 절) |
| `Button` | `variant="filled-secondary"`, `className="flex-1"`, `isDisabled` | `hierarchy=secondary` (`get_design_context` 기본 인스턴스가 `1:4039` = filled/secondary/default) + flex-grow 1 · basis 0 |
| `OSBarBottomNavigation` | 없음 (기본값) | 위와 같음 |

## 필요하지만 없는 토큰

없음. 이 화면의 레이아웃 값 전부가 `LoginScreen` 이 이미 재사용한 기존 토큰으로 덮인다.

## 불명확한 값

없음. 레이어 이름(`SignIn`)과 실제 내용(회원가입)이 다른 점은 위 "레이어 이름과 실제
내용이 다르다" 절에서 스크린샷·타이틀·필드 문구·CTA 문구 대조로 확인을 마쳤다.
FR-2.1(에러 variant 부재)·FR-2.2(강도 가이드 부재)는 불명확한 값이 아니라 **Figma 에
없는 것을 확인한 결과**이며, 판단 근거를 위 각 절에 적었다.

## 검증

| 항목 | 결과 |
|---|---|
| `npm run typecheck` | 통과 (`tsc -b --noEmit`, 출력 없음) |
| `npm run build` | 통과 (exit 0, `tsc -b && vite build`, `✓ 58 modules transformed`) |
| 스크린샷 대조 | `get_screenshot`(27821:7158) 과 구성 요소·간격·문구 1:1 대조 — 상태바 → 헤더(타이틀 없음, 뒤로가기만) → 타이틀 "회원가입" → 아이디 필드(도움말 없음) → 비밀번호 필드(마스킹, 눈 아이콘, `*`) → 회원가입 버튼(1개, 검정 배경) → 홈 인디케이터. 일치 |

## 목적 3 산출물

**4/4** — ① 이 파일 · ② `SignUpScreen.tsx` · ③ `SignUpScreen.stories.tsx` · ④ 위 검증 표.
