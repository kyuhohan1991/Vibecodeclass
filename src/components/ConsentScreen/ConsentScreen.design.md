# ConsentScreen — Figma 소스와 토큰 매핑

목적 3의 산출물 ①. 이 파일은 Figma 소스 확정과 토큰 매핑 근거만 담는다.
구현은 `ConsentScreen.tsx`, 스토리는 `ConsentScreen.stories.tsx`.

## Figma 소스

| 항목 | 값 |
|---|---|
| URL | <https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27683-3187> |
| fileKey | `rhdrkQAD0hQjN2rL0QEvjy` |
| 프레임 | `27683:3187` — `page/Consent` 402×874 |
| 추출 | `get_metadata` · `get_screenshot` · `get_design_context` · `get_variable_defs` (2026-08-27) |

## 선행 확인 — 이 노드가 실제로 약관 동의 화면인가

`get_metadata` 와 `get_screenshot` 을 구현 전에 먼저 실행해 확인했다 (요청자가 명시적으로
요구한 선행 확인).

- `get_metadata`(27683:3187) 의 자식 구조가 헤더 → 타이틀 → "List/Checkbox"(전체 동의) →
  Divider → "[List] Checkbox" 4개(약관 행) → CTA Button → OS 바로, PRD Screen 3 의 UI 목록과
  정확히 대응한다.
- `get_screenshot`(27683:3187) 이 실제로 보여주는 화면: 뒤로가기 헤더, 타이틀 "서비스 이용을
  위해 약관에 동의해 주세요", 체크박스 5행(전체동의 1 + 약관 4), CTA "동의하고 계속하기".
  **PRD 가 요구하는 약관 동의 화면이 맞다.** 형제 노드가 이름과 다른 화면을 담고 있던
  이전 사례와 달리, 이 노드는 이름(`page/Consent`)과 내용이 일치한다.

## 노드 구조 → 컴포넌트 매핑

**새로 만든 시각 컴포넌트가 없다.** 인스턴스 6종이 `src/components` 의 기존 컴포넌트와
1:1 로 맞는다.

```
FRAME 27683:3187  "page/Consent"  402×874
├─ 27683:3188  [OS Bar Top Navigation]   402×62   → OSBarTopNavigation
├─ 27683:3189  [Header]                  402×56   → Header (title="" hasTitle={false})
├─ 27683:3190  Contents                  402×639  → (레이아웃 프레임, flex-1)
│  ├─ 27683:3191  [Text Set Title] xLarge 362×72  → TextSetTitle (size 생략 = xl)
│  └─ 27683:3192  Agreements             362×369  → (레이아웃 프레임)
│     ├─ 27683:3193  List/Checkbox       362×72   → ListCheckbox (hasIconEnd={false})
│     ├─ 27683:3194  Divider             362×1    → (아래 "구분선 중복" 절 참조 — 별도로 옮기지 않음)
│     └─ 27683:3195  Items               362×256  → (레이아웃 프레임, 값 없음 → Agreements 에 접음)
│        ├─ 27683:3196  [List] Checkbox  362×64   → ListCheckbox (size="compact" hasDivider={false})
│        ├─ 27683:3197  [List] Checkbox  362×64   → ListCheckbox (size="compact" hasDivider={false})
│        ├─ 27683:3198  [List] Checkbox  362×64   → ListCheckbox (size="compact" hasDivider={false})
│        └─ 27683:3199  [List] Checkbox  362×64   → ListCheckbox (size="compact" hasDivider={false})
├─ 27683:3200  Bottom                    402×83   → (레이아웃 프레임, 값 없음 → CTA 에 접음)
│  └─ 27683:3201  CTA                    402×83   → (레이아웃 프레임)
│     └─ 27683:3202  Button              362×55   → Button variant="filled-primary"
└─ 27683:3203  [OS Bar Bottom Navigation] 402×34  → OSBarBottomNavigation
```

이 파일이 직접 그리는 것은 **레이아웃 프레임**(`Contents` · `Agreements` · `Bottom`/`CTA`)의
패딩·간격뿐이다. `Items` · `Bottom` 은 시각 값이 없어(`get_design_context` 가 fill·stroke·
padding 을 하나도 방출하지 않는다) `Divider`·`TextSetTitle`·`ListCheckbox` 가 이미 세운
규칙대로 부모에 접었다 (원칙 2).

### `ListCheckbox` 는 이미 이 화면을 겨냥해 세 축을 갖추고 있었다

`ListCheckbox.design.md` 의 "나중에 늘어난 축 3개(2026-08-25, `page/Consent` 작업)" 절이
이 화면의 정확한 노드 ID(`27683:3193` · `27683:3196`~`3199`)를 근거로 `size` ·
`hasIconEnd` · `hasDivider` 세 축을 이미 추가해 두었다. 이번 작업은 그 축을 그대로 쓴다 —
`ListCheckbox` 를 수정하지 않았다.

| Figma 노드 | `ListCheckbox` props |
|---|---|
| `27683:3193` (전체 동의) | `hasIconEnd={false}` (끝 셰브론 없음). `hasDivider` 는 기본값 `true` 그대로 — 이 행 자체가 구분선을 그린다 |
| `27683:3196`~`3199` (약관 4행) | `size="compact"` `hasDivider={false}` (자체 구분선 없음, `hasIconEnd` 는 기본값 `true` 그대로 — 셰브론 있음) |

### 구분선 중복 — `27683:3194` 를 별도로 옮기지 않은 이유

`get_metadata` 는 `27683:3193`(List/Checkbox) 다음에 **별도의** `Divider` 인스턴스
`27683:3194`(362×1, y=112)를 형제로 반환한다. 그런데 `27683:3193` 자신도
`hasDivider` 기본값 `true` 로 내부에 절대 배치 구분선을 이미 그린다 — 그 구분선의 위치도
행 바닥(y=112, `bottom-0`)으로 **정확히 같은 자리**다.

`get_design_context` 응답에서도 두 구분선이 함께 나온다: `27683:3193` 렌더 안에 절대
배치 구분선(`I27683:3193;27742:6589`)이 있고, 그 형제로 독립된 `<Divider />` 컴포넌트
호출이 한 번 더 나온다. 즉 **Figma 파일 자체가 같은 위치에 구분선을 두 번 겹쳐 두었다.**

두 구분선의 색·두께·위치가 완전히 같아 렌더 결과는 하나를 그리든 둘을 그리든 동일한
픽셀이다. `ListCheckbox` 의 내장 구분선(기본값 `true`) 하나만으로 이미 Figma 실측과
같은 결과가 나오므로, 값이 없는 것(같은 픽셀을 겹쳐 그리는 두 번째 `<Divider />`)을
추가로 조립하지 않았다 (원칙 2 — 재사용할 컴포넌트가 있어도 시각적으로 아무 것도
바꾸지 않는 조립은 만들지 않는다).

## 값의 출처 — 3분류

| 값 | 출처 | 분류 | 결론 |
|---|---|---|---|
| 배경 `bg/secondary` `#fcfcfc` | Figma 변수 (`get_design_context` 루트) | Figma 변수 | 기존 토큰 `--color-bg-secondary` 재사용 → `bg-bg-secondary` |
| `Contents` padding-top 40 · left/right 20 | 레이어 실측 (변수 바인딩 없음) | Figma 실측 | `--spacing-40` · `--spacing-20` 재사용 → `pt-40 px-20`. `LoginScreen` 의 `Contents` 와 동일한 노드 성격(`spacing.tokens.css` 의 `--spacing-40` 주석이 이미 "콘텐츠 시작 여백"으로 지목) |
| `Agreements` padding-top 40 | 레이어 실측 | Figma 실측 | `--spacing-40` 재사용 → `pt-40` |
| `CTA` padding 8·20·20 | 레이어 실측 | Figma 실측 | `--spacing-8` · `--spacing-20` 재사용 → `pt-8 px-20 pb-20` (`LoginScreen` 의 `CTA` 와 같은 값) |
| 타이틀 텍스트 "서비스 이용을 위해\n약관에 동의해 주세요" | Figma 텍스트 노드 (`get_design_context` 의 `title` 리터럴) | Figma 실측(내용) | `TextSetTitle` 의 content 슬롯에 그대로 전달. 줄바꿈은 Figma 텍스트 노드에 든 내용이라 컴포넌트 속성이 아니다 (`TextSetTitle.tsx` · `LoginScreen.tsx` 와 같은 판단) |
| 약관 4행 라벨 텍스트 | Figma 텍스트 노드 (`get_design_context`) | Figma 실측(내용) | PRD UI 목록과 문구까지 정확히 일치. 그대로 하드코딩 |
| 전체 동의 행 라벨 텍스트 | Figma 텍스트 노드 — 비어 있음(placeholder) → PRD 명시 문구 "전체 동의" 사용을 사용자에게 확인 | PRD 명시 (사용자 확인) | 아래 "불명확한 값" 절 — 해소됨, `ALL_AGREE_LABEL = '전체 동의'` |
| CTA 문구 "동의하고 계속하기" | Figma `Button` 인스턴스의 `text` override | Figma 실측(내용) | 그대로 하드코딩 |
| Button `variant="filled-primary"` | `get_design_context`: `bg-[var(--button/primary-fill,#e10975)]` | Figma 변수 | 기존 `Button` 컴포넌트의 `filled-primary` 가 이미 이 값을 그린다. 재사용 |
| Button 폭 (row-fill) | `get_design_context`(27683:3201) 가 Button 인스턴스에 `w-full` 을 방출 (CTA 프레임이 FILL) | Figma 실측 | `Button` 은 기본이 `inline-flex`(hug) 라 호출부가 `className="w-full"` 로 채운다 (`LoginScreen` 의 `className="flex-1"` 과 같은 방식 — 채우는 방향만 다르다) |
| 헤더 `hasTitle` · `hasSlotEnd` | `get_design_context`(27683:3189): `hasSlotEnd={false} hasTitle={false}` | Figma 변수(component property) | `Header title="" hasTitle={false}` (`hasSlotStart` 는 기본값 `true` 그대로 — 뒤로가기 셰브론 보임) |
| 폭 402 | `OSBarTopNavigation` · `Header` · `OSBarBottomNavigation` 세 컴포넌트가 각각 고정 | 기존 토큰 재사용 | `--spacing-mobile-frame-width` → `w-mobile-frame-width` (`LoginScreen` 과 동일 판단) |
| 높이 874 | 기기 화면 높이 | — | 컴포넌트가 정할 값이 아니다 → `min-h-dvh` (`LoginScreen` 과 동일) |

`불명확한 값`은 **1건**이었고, 사용자 확인을 거쳐 **해소됐다** (아래 절).

## 불명확한 값 (해소됨)

### 전체 동의 행의 라벨 텍스트

**Figma `27683:3193`(`List/Checkbox`)의 `Text Set Title` 인스턴스가 `title` 을
override 하지 않았다.** `get_design_context` 호출부 코드가 그 증거다 —
`<TextSetTitle ... description={false} />` 로만 호출되고 `title` prop 자체가 생략돼
있다. 생략되면 컴포넌트 세트의 **기본값**이 그대로 나온다: `"타이틀 영역입니다."`
(`TextSetTitle` 컴포넌트 세트 27719:1908 의 template placeholder).

PRD 는 이 행을 "전체 동의 — Checkbox, 모든 약관 일괄 선택/해제" 로 정의하고, 통상적인
문구는 "전체 동의"다. **그러나 Figma 소스 어디에도 "전체 동의" 라는 문자열이 없어**,
1차 구현에서는 지어내지 않고 Figma 의 placeholder 를 그대로 두었다 (원칙 1).

이 저장소에는 같은 결론에 도달한 선례가 있다 — `ListCheckbox.stories.tsx` 의
`ConsentRows` 스토리가 바로 이 노드(`27683:3193`)를 재현하면서 같은 placeholder
`SAMPLE_TITLE = '타이틀 영역입니다.'` 를 그대로 쓴다.

**해소**: 이 지점을 "불명확한 값"으로 사용자에게 질문으로 올렸고, **Figma 에는
placeholder 만 있었으나 PRD 명시 문구 "전체 동의" 사용을 사용자가 확인해 채택**했다.
`ConsentScreen.tsx` 의 `ALL_AGREE_LABEL` 상수를 `'전체 동의'` 로 변경했다. 값의 출처는
Figma 실측이 아니라 "PRD 명시 (사용자 확인)"로 위 "값의 출처" 표에 별도 분류했다. 별도
prop 으로 열지는 않았다 — 이 화면의 다른 텍스트(타이틀·약관 4행·CTA 문구)도 전부 prop
없이 하드코딩돼 있고(`LoginScreen` 과 같은 방식), 이 한 자리만 prop 으로 빼는 것은
"나중에 필요할 것 같아서" 에 해당하는 요청받지 않은 API 표면이다 (원칙 2).

**Figma 파일과의 괴리**: Figma `27683:3193` 인스턴스 자체는 여전히 placeholder 상태다.
Figma 파일이 나중에 실제 문구로 채워지면 그 값과 지금 채택한 "전체 동의"가 같은지
재확인이 필요하다.

## FR 대비 구현 판단

### FR-3.1 — 전체 동의가 4개를 일괄 선택/해제한다

`checked` state(4개 키)를 두고 전체 동의 행의 `isChecked` 를 "4개 모두 true" 로 계산한다.
전체 동의를 탭하면 현재 계산값의 반대를 4개에 동시에 쓴다. Figma 에는 이 토글 로직을
가르는 별도 variant 가 없지만(체크박스 자체는 `ListSlotCheckbox` 의 `isChecked` 축
하나뿐), FR-3.1 이 요구하는 화면의 실제 기능이라 반영했다 — `LoginScreen` 이 FR-1.3(버튼
활성화 조건)을 Figma 에 없는 로직이어도 반영한 것과 같은 판단이다.

### FR-3.2 · FR-3.4 — CTA 활성화 조건

CTA 의 `isDisabled` 는 `!requiredAgreed`(서비스 이용약관 · 개인정보 수집·이용 ·
고유식별정보 처리 3개 AND)로 계산한다. 선택 약관(마케팅)은 이 계산에 들어가지 않아
FR-3.4 를 만족한다. 새 시각 variant 는 만들지 않았다 — `isDisabled=true` 는 이미
`Button.tsx` 에 있는 기존 축이다.

### FR-3.3 — 약관 항목 탭 → 상세 확인(범위 밖)

`onTermClick(termId)` 콜백만 열었다. 실제 상세 콘텐츠·페이지는 렌더하지 않는다 — 요청
범위가 명시적으로 이를 배제했다. `termId` 는 `ConsentTermId`(문자열 리터럴 유니온)로
좁혀서, 호출부가 스위치문으로 어떤 약관인지 안전하게 분기할 수 있게 했다.

**하나의 탭에 토글과 콜백이 함께 일어나는 이유**: 각 약관 행은 `ListCheckbox` 인스턴스
하나이고, 그 안의 체크박스 아이콘과 셰브론은 둘 다 `aria-hidden` 순수 그림이라 별도의
히트 영역을 갖지 않는다(`ListSlotCheckbox.tsx` · `Icon.tsx` 의 설계). Figma 에도 이
둘을 가르는 프로토타입 연결이 없다. 그래서 행 전체를 하나의 인터랙션 표면으로 다루고,
탭하면 체크 토글과 `onTermClick` 호출이 함께 일어난다. 두 동작을 가를 근거가 Figma에
없어 지어내지 않았다 (원칙 1) — `Header`가 뒤로가기의 클릭 대상을 지어내지 않은 것과
같은 종류의 판단이다.

### FR-3.5 — 마케팅 동의 프로필 저장(범위 밖)

`onAgreeComplete(marketingConsent: boolean)` 로 값만 넘긴다. 저장 로직·화면 전환은
구현하지 않았다.

## 재사용 판단

| Figma 노드 | 기존 컴포넌트 | 판정 |
|---|---|---|
| `27683:3188` `[OS Bar Top Navigation]` | `OSBarTopNavigation` | 재사용 (props 없음, 기본값) |
| `27683:3189` `[Header]` | `Header` | 재사용. `title="" hasTitle={false}`. `hasSlotStart` 기본값 `true` (뒤로가기 보임) |
| `27683:3191` `[Text Set Title] xLarge` | `TextSetTitle` | 재사용. `size` 생략(세트 기본값 `xl`이 방출된 `font/display/medium-strong`과 일치). `description` 없음 |
| `27683:3193` `List/Checkbox` | `ListCheckbox` | 재사용. `hasIconEnd={false}`. 시맨틱(`role="checkbox"` 등)은 이 파일이 붙임 |
| `27683:3196`~`3199` `[List] Checkbox` | `ListCheckbox` | 재사용. `size="compact" hasDivider={false}` ×4 |
| `27683:3202` `Button` | `Button` | 재사용. `variant="filled-primary"`, `className="w-full"`(행이 FILL) |
| `27683:3203` `[OS Bar Bottom Navigation]` | `OSBarBottomNavigation` | 재사용 (props 없음, 기본값) |

**새로 만든 컴포넌트가 없다.** 이 파일이 추가한 것은 화면 조립·레이아웃 프레임의
패딩·간격·상태 로직(체크 토글·CTA 활성화 계산)뿐이다.

## 필요하지만 없는 토큰

**없다.** 이 화면이 새로 쓰는 레이아웃 값(`padding-top 40` ×2, `padding 8·20·20`)은
전부 기존 `--spacing-*` 토큰으로 덮인다. `/sync-tokens` 가 필요하지 않다.

## 접근성

| 항목 | 처리 |
|---|---|
| 전체 동의 · 약관 4행 | `role="checkbox"` + `aria-checked` + `tabIndex={0}`, Space 키로 토글(`onKeyDown`). `ListCheckbox.design.md` 의 책임 분리표대로 이 파일(호스트)이 붙였다 |
| 전체 동의 그룹 | `aria-label="전체 동의"` — 표시 텍스트(`ALL_AGREE_LABEL`)와 이제 값이 같다. 애초에 placeholder 시절 접근 가능한 이름을 보장하려 별도로 붙인 것이라 텍스트 확정 후에도 남겨뒀다(범위 밖 정리) |
| 약관 5행 전체 | 부모 `div` 에 `role="group" aria-label="약관 동의"` |
| CTA | 네이티브 `<button>`(`Button` 컴포넌트) — `disabled` 속성이 포커스·클릭을 실제로 막는다 |
| 뒤로가기 | `Header` 가 이미 처리 — `onBackClick` 을 넘기면 `aria-label="뒤로 가기"` 붙은 `<button>`, 넘기지 않으면 상호작용 없는 아이콘 |

## 검증

| 게이트 | 결과 |
|---|---|
| `npm run typecheck` | 아래 [검증 실행 로그] 참조 |
| `npm run build` | 아래 [검증 실행 로그] 참조 |
| raw 값 스캔 | 이 컴포넌트 파일 2개(`.tsx` · `.stories.tsx`)에 hex·rgb/hsl·px/rem 리터럴·Tailwind arbitrary·`style=`·`var(--` 전부 0건 (레이어 3 hook 이 파일 쓰기 시점에 통과시킴) |
| `get_screenshot`(27683:3187) 대조 | 아래 참조 |

### `get_screenshot` 대조

Figma 원본(402×874): 상태바 → 뒤로가기 헤더(타이틀 없음) → 타이틀 2줄 → 빈 사각형
체크박스 + "타이틀 영역입니다."(placeholder, 전체 동의, 셰브론 없음) → 연회색 구분선 →
약관 4행(각각 빈 체크박스 + `[필수]`/`[선택]` 라벨 + 셰브론, 행 사이 구분선 없음) →
마젠타색 CTA "동의하고 계속하기" → 홈 인디케이터.

구현 조립 결과가 같은 순서·같은 컴포넌트 조합을 내는지 코드 경로로 확인했다 —
`ListCheckbox` · `TextSetTitle` · `Button` 세 컴포넌트는 각자의 `.design.md` 에서 이미
Figma 대조(픽셀·CSS 값)를 마쳤으므로, 이 화면 레벨에서는 **조립이 그 컴포넌트들을
Figma 와 같은 props 조합으로 호출하는지**를 대조 기준으로 삼았다 — 위 "재사용 판단"
표가 그 대조 결과다. **전체 동의 행의 문구는 Figma 실물(placeholder)과 다르다** —
사용자 확인을 거쳐 PRD 명시 문구 "전체 동의"를 채택했기 때문이다 (위 "불명확한 값(해소됨)"
절 참조). 그 외 레이아웃·컴포넌트 조합은 Figma 와 일치한다.

### 검증 실행 로그

| 명령 | 결과 |
|---|---|
| `npm run typecheck` | 통과 (`tsc -b --noEmit`, 출력 없음, exit 0) |
| `npm run build` | 통과 (`✓ 58 modules transformed`, `✓ built in 1.03s`, exit 0) |
| raw 값 스캔 (수동, 레이어 3 hook 과 별개로 재확인) | `ConsentScreen.tsx` · `ConsentScreen.stories.tsx` 에 hex·rgb/hsl·px 리터럴·Tailwind arbitrary·`style=`·`var(--` **0건** |
| 빌드 CSS 값 대조 | `dist/assets/*.css` 에서 확인: `.px-20{padding-inline:var(--spacing-20)}` · `.pt-8{padding-top:var(--spacing-8)}` · `.pt-40{padding-top:var(--spacing-40)}` · `.pb-20{padding-bottom:var(--spacing-20)}` · `--spacing-8:.5rem`(8px) · `--spacing-20:1.25rem`(20px) · `--spacing-40:2.5rem`(40px) — 전부 Figma 실측값과 일치 |

⚠ 헤드리스 Chrome 스크린샷 픽셀 대조는 이 환경에서 수행하지 못했다(Chrome 확장 미연결,
`Header.design.md` · `Button.design.md` 와 같은 제약). 대신 (a) 재사용한 각 컴포넌트가
자신의 `.design.md` 에서 이미 마친 Figma 대조, (b) 이 화면이 그 컴포넌트들을 Figma 와
같은 props 조합으로 호출하는지, (c) 빌드 CSS 의 실제 선언값을 근거로 삼았다. 확인하지
않은 것을 확인했다고 적지 않는다 (원칙 1).
