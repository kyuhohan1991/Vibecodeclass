# LoginErrorScreen — Figma 소스와 토큰 매핑

목적 3의 산출물 ①. Figma 소스 확정과 토큰 매핑 근거만 담는다.

> **상태: 구현 완료.** `LoginErrorScreen.tsx` · `LoginErrorScreen.stories.tsx` 가 내려가 있다.
> 검증 결과는 맨 아래 [검증](#검증) 절 참조.

## Figma 소스

| 항목 | 값 |
|---|---|
| URL | <https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=29865-594> |
| fileKey | `rhdrkQAD0hQjN2rL0QEvjy` |
| 프레임 | `29865:594` — `page/Login/Error` 402×874 |
| 추출 | `get_metadata` · `get_screenshot` · `get_design_context` · `get_variable_defs` (2026-08-27) |

## 노드 확인 — PRD Screen 5 와 일치

요청에 "형제 노드 이름이 실제 내용과 다른 사례가 있었다"는 주의가 있어, 구현 전
`get_metadata` + `get_screenshot` 으로 먼저 대조했다.

- `get_metadata`(29865:594) 구조: `OSBar/TopNavigation` → `Header` → `Contents`
  (`Icon/circle-fill` + `TextSetTitle`) → `Bottom`(`CTA` 안에 `Button` ×2) →
  `OSBar/BottomNavigation`.
- `get_screenshot`(29865:594) 실제 렌더: 원형 빨간 에러 아이콘, "로그인하지 못했어요"
  타이틀, "아이디 또는 비밀번호를 확인해 주세요" 설명, "비밀번호 찾기"(어두운 배경)·
  "다시 시도"(마젠타 배경) 버튼 2개.

PRD Screen 5(로그인 에러)의 UI 목록(헤더·에러 아이콘·에러 타이틀·에러 설명·비밀번호
찾기·다시 시도)과 문구까지 1:1 로 일치한다. **다른 화면이 아니다** — 구현을 진행했다.

## 노드 구조 → 컴포넌트 매핑

**새로 만든 시각 컴포넌트는 없다.** 인스턴스 6종이 `src/components` 의 기존 컴포넌트와
1:1 로 맞는다.

```
FRAME 29865:594  "page/Login/Error"  402×874
├─ 29865:665  OSBar/TopNavigation      402×62   → OSBarTopNavigation
├─ 29865:684  Header                   402×56   → Header (title="" hasTitle={false})
├─ 29865:693  Contents                 402×639  → (레이아웃 프레임, flex-1)
│  ├─ 29865:699  Icon/circle-fill      24×24    → Icon (name="circle-fill" color="negative")
│  └─ 29865:701  TextSetTitle          362×75   → TextSetTitle (className="text-center")
├─ 29865:694  Bottom                   402×83   → (레이아웃 프레임)
│  └─ 29865:705  CTA                   402×83   → (레이아웃 프레임)
│     ├─ 29865:706  Button             177×55   → Button variant="filled-secondary"
│     └─ 29865:709  Button             177×55   → Button variant="filled-primary"
└─ 29865:695  OSBar/BottomNavigation   402×34   → OSBarBottomNavigation
```

이 파일이 직접 그리는 것은 **레이아웃 프레임 3개**(`Contents`·`Bottom`·`CTA`)뿐이고,
그 프레임들이 갖는 시각 값은 패딩·간격뿐이다.

## 값의 출처 — `불명` 0건

`get_variable_defs`(29865:594) 는 `Header.design.md`·`Button.design.md`·
`TextSetTitle.design.md` 등 기존 컴포넌트가 이미 매핑한 변수 집합과 대부분 겹친다
(`bg/secondary` · `text/primary` · `text/secondary` · `button/*` · `spacing/*` 등).
이 화면이 새로 쓰는 값은 다음 두 가지다.

| Figma 값 | 위치 | 출처 | 토큰 | 판정 |
|---|---|---|---|---|
| gap 16 (아이콘 ↔ TextSetTitle) | `Contents` 29865:693 | 레이어 실측 (변수 바인딩 없음) | `--spacing-16` | 재사용 → `gap-16`. `spacing.tokens.css` 주석이 이미 *"아이콘 ↔ 텍스트 간격"* 으로 이 용도를 지목 |
| icon fill | `Icon/circle-fill` 29865:699 | Figma 변수 `icon/negative` | `--color-icon-negative` | 재사용 → `Icon color="negative"`. 같은 Figma 변수, 같은 값 |

CTA 패딩·간격(`pt-8 px-20 pb-20 gap-8`)은 `LoginScreen.design.md` 가 이미 매핑한
`spacing/8`·`spacing/20` 과 동일한 조합이라 그대로 재사용했다. **새로 추가한 토큰은
없다. `불명` 0건.**

### 토큰이 아닌 클래스

| 클래스 | 왜 토큰이 아닌가 |
|---|---|
| `min-h-dvh` | 뷰포트 상대 단위. 874 는 기기 화면 높이라 컴포넌트가 정할 값이 아니다. `LoginScreen`·`App.tsx` 와 같은 판단 |
| `flex-1` (`Contents`) | Figma 높이 639 = 874 − (62+56+83+34) 의 나머지. 제약이 아니라 배분 결과 |
| `flex-1` (Button ×2) | `get_design_context(29865:705)` 가 두 Button 인스턴스에 `flex-grow:1 flex-shrink:0 flex-basis:0` 을 방출한다. 추정이 아니다 |
| `overflow-hidden` (`Contents`·`Bottom`) | Figma `overflow-clip` 을 그대로 옮긴 레이아웃 동작. 시각 값이 아니다 |
| `text-center` (`TextSetTitle` 호출부) | 아래 "텍스트 중앙 정렬" 절 참조 |
| `flex` `flex-col` `w-full` `items-*` `justify-*` | 레이아웃 동작. 시각 값이 아니다 |

## 텍스트 중앙 정렬 — `TextSetTitle` 을 고치지 않았다

`get_design_context`(29865:701) 는 `TextSetTitle` 래퍼(`wrapper`)에 `text-center` 를
방출한다. `LoginScreen`(27818:7075)의 같은 컴포넌트 인스턴스는 이 클래스가 없어
좌측 정렬이다 — **인스턴스별 오버라이드**이지 컴포넌트 세트의 새 property 가 아니다
(`TextSetTitle.design.md` 기준으로도 component property 는 `size`·`description` 둘뿐).

`TextSetTitle.tsx` 의 두 `<p>` 는 자체 `text-align` 을 선언하지 않으므로, 호출부가
이미 `HTMLAttributes` 로 열려 있는 `className` prop 에 `text-center` 를 얹으면 CSS
상속으로 제목·설명 두 줄 모두 가운데 정렬된다. **`TextSetTitle.tsx` 를 편집하지
않았다** — 여러 화면이 공유하는 컴포넌트에 이 화면 하나를 위한 새 prop·variant를
추가하는 것은 요청 범위 밖 변경이다 (원칙 2, 3). 기존에 이미 열려 있는 통로만 썼다.

## FR-5.1 — 아이디/비밀번호 중 무엇이 틀렸는지 특정하지 않는다

Figma 문구 "아이디 또는 비밀번호를 확인해 주세요"를 그대로 옮겼다. 어느 쪽이
틀렸는지 구분하는 로직·분기·조건부 문구를 추가하지 않았다 — 추가하면 오히려
FR-5.1 요구("특정하지 않는다")를 위반한다.

## FR-5.2 · FR-5.4 — 콜백만 노출, 실제 이동은 범위 밖

`onRetry`("다시 시도")·`onFindPassword`("비밀번호 찾기") 둘 다 클릭 핸들러만
받는다. 실제 라우팅·입력값 초기화는 이 컴포넌트가 하지 않는다 — 노드 29865:594 의
시각·클릭 신호만 다룬다는 요청 범위 그대로다.

## FR-5.3(계정 보호 잠금 안내, P1) — 구현하지 않았다

`get_metadata`(29865:594) 에는 이 페이지 프레임이 하나뿐이고, 5회 이상 실패 시의
잠금 안내를 나타내는 형제 variant·별도 상태·컴포넌트가 Figma 에 없다. 지어내지
않았다 — 아래 [불명확한 값](#불명확한-값) 참조.

## 뒤로가기는 상호작용을 넣지 않았다

`Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
아이콘으로 남는다(`Header.tsx` 자체 문서). Figma 에 이동 대상을 정하는 프로토타입
연결이 없고, PRD FR-5.1~5.4 에도 뒤로가기 동작을 정하는 지시가 없다 — 지어내지
않았다 (원칙 1). `LoginScreen` 과 같은 판단이다.

## 넘긴 props

| 컴포넌트 | props | Figma 근거 |
|---|---|---|
| `OSBarTopNavigation` | 없음 (기본값) | `transparent=false, onFrameHigh=false` |
| `Header` | `title="" hasTitle={false}` | `get_design_context(29865:684)` 가 `hasTitle={false}` 로 방출 |
| `Icon` | `name="circle-fill" color="negative"` | 29865:699, Figma 변수 `icon/negative` |
| `TextSetTitle` | `className="text-center"`, `title`, `description` | `size` 생략 — 세트 기본값 `xl`. 방출된 타이포가 `font/display/medium-strong`·`font/body/large` 로 `xl` 값과 일치. `text-center` 근거는 위 절 참조 |
| `Button` ×2 | `variant`, `className="flex-1"`, `onClick` | `hierarchy=secondary`/`primary` + flex-grow 1 · basis 0 |
| `OSBarBottomNavigation` | 없음 (기본값) | 위와 같음 |

## 필요하지만 없는 토큰

없음. 이 화면의 값 전부가 기존 토큰으로 덮인다.

## 불명확한 값

- **FR-5.3(계정 보호 잠금 안내)**: Figma 파일에 이 variant 가 존재하지 않는다.
  `get_metadata`(29865:594) 기준 이 프레임은 하나뿐이고 잠금 안내를 나타내는 형제
  노드가 없다. 지어내지 않고 구현에서 제외했다 — PRD 도 이 항목을 P1(우선순위 낮음)
  으로 표시했다.

## 검증

| 항목 | 결과 |
|---|---|
| `npm run typecheck` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| `npm run build` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| 스크린샷 대조 | `get_screenshot`(29865:594) 과 구성 요소·간격·문구 1:1 대조 — 상태바 → 헤더(타이틀 없음, 뒤로가기만) → 빨간 원형 에러 아이콘 → 타이틀 "로그인하지 못했어요" → 설명 "아이디 또는 비밀번호를 확인해 주세요"(가운데 정렬) → "비밀번호 찾기"/"다시 시도" 버튼 → 홈 인디케이터. 일치 |

### 검증 실행 로그

```
> npm run typecheck
> tsc -b --noEmit
(오류 없음)

> npm run build
> tsc -b && vite build
✓ 58 modules transformed.
✓ built in 1.05s
```

레이어 3 파일 쓰기 게이트(`check-hardcode.mjs`)도 통과했다 — 최초 작성 시 주석에 남긴
hex 값(`#da0707`·`#e51a1a`) 3건이 걸려 쓰기가 차단되었고, 토큰 이름 참조로 바꾼 뒤
재작성해 통과했다. `npm run scan:tokens` 는 아직 저장소에 없다(CLAUDE.md "아직 비어
있는 것" 참조) — 추가되면 이 화면도 대상에 포함된다.
