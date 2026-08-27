# PlanSelectionScreen — Figma 소스와 토큰 매핑

목적 3의 산출물 ①. Figma 소스 확정과 토큰 매핑 근거만 담는다.

> **상태: 구현 완료.** `PlanSelectionScreen.tsx` · `PlanSelectionScreen.stories.tsx` 가
> 내려가 있다. 검증 결과는 맨 아래 [검증](#검증) 절 참조.

## Figma 소스

| 항목 | 값 |
|---|---|
| URL | <https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27683-3204> |
| fileKey | `rhdrkQAD0hQjN2rL0QEvjy` |
| 프레임 | `27683:3204` — `page/List` 402×874 |
| 추출 | `get_metadata` · `get_screenshot` · `get_design_context` · `get_variable_defs` (2026-08-27) |

## 형제 노드 이름 검증 — 실제로 "요금제 선택" 화면이 맞다

작업 지시에 "이전 작업에서 같은 파일의 형제 노드 이름이 실제 내용과 다른 사례가 있었다"는
주의가 있어, 구현 전에 `get_metadata` + `get_screenshot`(27683:3204)으로 실제 내용을 먼저
확인했다. 결과: 헤더 타이틀 "요금제 선택", 탭 "5G/LTE/알뜰폰", 본문 타이틀
"가입할 요금제를 선택해 주세요", 리스트 3행 + 라디오, 하단 "뒤로가기"·"선택 완료" 버튼 —
PRD Screen 4 설명과 노드 이름(`page/List`) · 실제 렌더가 모두 일치한다. 불일치 없음.

## 노드 구조 → 컴포넌트 매핑

**새로 만든 시각 컴포넌트는 없다.** 인스턴스 전부가 `src/components` 의 기존 컴포넌트와
1:1 로 맞는다.

```
FRAME 27683:3204  "page/List"  402×874
├─ 27683:3205  [OS Bar Top Navigation]    402×62   → OSBarTopNavigation
├─ 27683:3206  [Header]                   402×56   → Header (title="요금제 선택")
├─ 27683:3207  Tab                        402×49   → Tab (items=["5G","LTE","알뜰폰"])
├─ 27683:3208  Contents                   402×590  → (레이아웃 프레임, flex-1)
│  ├─ 27683:3209  [Text Set Title] Large  362×62   → TextSetTitle size="lg"
│  └─ 27683:3210  Plans                   362×232  → (레이아웃 프레임)
│     ├─ 27683:3211  [List] Radio (selected)  362×72  → ListRadio isChecked
│     ├─ 27683:3212  List/Radio               362×72  → ListRadio
│     └─ 27683:3213  List/Radio               362×72  → ListRadio
├─ 27683:3214  Bottom                     402×83   → (레이아웃 프레임)
│  └─ 27683:3215  CTA                     402×83   → (레이아웃 프레임)
│     ├─ 27683:3216  Button               177×55   → Button variant="filled-secondary"
│     └─ 27683:3217  Button               177×55   → Button variant="filled-primary"
└─ 27683:3218  [OS Bar Bottom Navigation] 402×34   → OSBarBottomNavigation
```

이 파일이 직접 그리는 것은 **레이아웃 프레임 3개**(`Contents`·`Plans`·`Bottom`/`CTA`)뿐이고,
그 프레임들이 갖는 시각 값은 패딩·간격뿐이다. `LoginScreen.tsx` 와 같은 성격이다.

## 값의 출처 — 3분류

`get_variable_defs`(27683:3204)는 기존 컴포넌트가 이미 매핑한 변수 집합과 대부분 겹친다
(`border/*` · `text/*` · `spacing/*` · `button/*` · `font/*`). 이 화면이 새로 쓰는
레이아웃 값은 다음 3개뿐이고 전부 **기존 토큰**으로 덮인다.

| Figma 값 | 위치 | 출처 | 토큰 | 판정 |
|---|---|---|---|---|
| padding-top 32 · left/right 20 | `Contents` 27683:3208 | 레이어 실측 (변수 바인딩 없음) | `--spacing-32` · `--spacing-20` | 재사용 → `pt-32 px-20` |
| padding-top 16 | `Plans` 27683:3210 | 레이어 실측 | `--spacing-16` | 재사용 → `pt-16` |
| padding 8·20·20 · gap 8 | `CTA` 27683:3215 | 레이어 실측 | `--spacing-8` · `--spacing-20` | 재사용 → `pt-8 px-20 pb-20 gap-8` |

`spacing.tokens.css` 의 기존 주석이 `--spacing-32` 를 이미 *"탭 하위 콘텐츠 시작 여백"*
으로 지목하고 있어 이 화면의 `Contents` 패딩과 정확히 일치한다. **새로 추가한 토큰은
없다. `불명` 0건 (구조·레이아웃 값 기준. 콘텐츠 데이터에 대한 예외는 아래 "불명확한 값"
절 참조).**

### 토큰이 아닌 클래스

| 클래스 | 왜 토큰이 아닌가 |
|---|---|
| `min-h-dvh` | 뷰포트 상대 단위. 874 는 기기 화면 높이라 컴포넌트가 정할 값이 아니다. `LoginScreen.tsx` 가 이미 쓰는 방식 |
| `flex-1` (`Contents`) | Figma 높이 590 = 874 − (62+56+49+83+34) 의 나머지. 제약이 아니라 배분 결과 |
| `flex-1` (Button ×2) | `get_design_context(27683:3215)` 가 두 Button 인스턴스에 `flex-grow:1 flex-shrink:0 flex-basis:0` 을 방출한다. 추정이 아니다 |
| `flex` `flex-col` `w-full` `items-*` | 레이아웃 동작. 시각 값이 아니다 |

## `TextSetTitle` 크기 판정 — `lg`

`get_design_context`(27683:3204)는 이 타이틀을 별도 함수(`TextSetTitleLarge`, Figma 노드
35:16086)로 방출한다. 방출된 타이포는 제목 크기 24·`Pretendard Bold`, 보조 크기
18·`Medium`이다. `TextSetTitle.design.md` 매핑표를 대조하면 이는 `lg` variant(node
27683:4426, `font/title/large-strong` + `font/body/large`)와 정확히 같다. 이 화면은
`hasDescription={false}` 이므로 `description` prop 을 넘기지 않았다.

## 불명확한 값 — 요금제 콘텐츠 데이터

구조·레이아웃·토큰은 전부 확정됐지만, **PRD FR-4.2·FR-4.3 이 요구하는 실제 요금제
데이터는 Figma 노드 27683:3204 안에 존재하지 않는다.** 지어내지 않고 아래와 같이
그대로 보고한다.

| PRD 요구 | Figma 실제 상태 | 처리 |
|---|---|---|
| FR-4.3: 카드에 요금제명 표시 | 3개 인스턴스(27683:3211·3212·3213) 모두 텍스트가 "타이틀 영역입니다." 로 동일 — Figma 컴포넌트 세트 기본 placeholder 이고 이 화면에서 재정의되지 않았다 | 있는 그대로 옮겼다. 실제 상품명을 지어내지 않았다 |
| FR-4.3: 월 요금 표시 | 각 인스턴스의 `Text Set Title` 이 `description={false}` 로 방출된다 — 보조 텍스트 자리 자체가 렌더되지 않는다 | 표시하지 않았다. `description` 을 켜면 `ListRadio` 의 행 높이(72)가 깨진다(`ListRadio.tsx` 기존 판단) |
| FR-4.3: 주요 혜택 표시 | 위와 동일 — 보조 텍스트 자리가 없어 두 번째 텍스트를 넣을 자리가 Figma 에 없다 | 표시하지 않았다 |
| FR-4.2: 탭 전환 시 카테고리별 리스트 갱신 | 이 프레임은 `5G` 탭이 선택된 스냅샷 1개뿐이고, `LTE`·`알뜰폰` 선택 시 목록 내용을 정의하는 노드가 없다 | 세 탭이 같은 `PLAN_ITEMS` 배열을 공유한다. 탭 전환 시 선택 상태만 초기화해 "카테고리 진입"을 흉내내지만, 실제 카테고리별 상품 차이는 지어내지 않았다 |

**결론**: 이 3개 항목은 Figma 로부터 실제 값을 읽을 수 없어 값 자체는 비워 두었다
(불명 → 구현하지 않음). 구조·인터랙션(탭 전환·라디오 선택·CTA 활성화)은 확정된 값만으로
전부 구현했다. 실제 요금제명·금액·혜택 카피가 Figma 또는 별도 데이터 소스로 채워지면
`PLAN_ITEMS` 배열만 교체하면 된다.

## FR-4.1 — 기본 탭 "5G"

`selectedTab` 초기값 0. Figma 27683:3207 의 첫 번째 `Tab/ Item` 인스턴스에만 선택
표시선이 있다(`get_design_context` 확인).

## FR-4.4 — 하나를 선택해야 "선택 완료"가 활성화된다

Figma 27683:3211(`[List] Radio (selected)`)이 첫 번째 행을 이미 선택된 상태로 그리고,
그 상태에서 "선택 완료" 버튼도 `filled-primary` 활성 색으로 렌더된다(`get_screenshot`
확인 — 회색 비활성 색이 아니다). 그래서 `selectedPlanId` 초기값을 `PLAN_ITEMS[0].id`
로 두어 이 기본 상태를 그대로 재현했다. Figma 에 "미선택" 스냅샷이 없어 그 상태를
지어내 기본값으로 쓰지 않았다(원칙 1). 라디오 그룹은 초기화 이후 선택이 항상 존재하므로
`isDisabled={!selectedPlanId}` 로 만든 게이트는 FR-4.4 의 조건(선택돼야 활성화)을
구조적으로 항상 만족한다.

## FR-4.5 · FR-4.6 — 범위 밖

화면 전환·상태 유지는 이 컴포넌트가 하지 않는다. `onSelectComplete(planId)` ·
`onBack` 콜백만 노출한다.

## 넘긴 props

| 컴포넌트 | props | Figma 근거 |
|---|---|---|
| `OSBarTopNavigation` | 없음 (기본값) | `transparent=false, onFrameHigh=false` |
| `Header` | `title="요금제 선택"`, `onSlotStartClick={onBack}` | `hasSlotEnd={false}` 는 기본값과 같아 생략. `title` 은 `get_design_context` 가 방출한 문자열 그대로 |
| `Tab` | `items={["5G","LTE","알뜰폰"]}` `selectedIndex` `onSelect` | 인스턴스 3개의 재정의된 라벨과 첫 항목 선택 표시선 |
| `TextSetTitle` | `size="lg"` `title` (2줄) | 위 "크기 판정" 절 참조. `description` 없음 |
| `ListRadio` ×3 | `isChecked` `title="타이틀 영역입니다."` (+ 호스트가 얹는 `role`·`aria-checked`·`onClick`) | 위 "불명확한 값" 절 참조 |
| `Button`(뒤로가기) | `variant="filled-secondary"` `className="flex-1"` `onClick={onBack}` | `hierarchy=secondary` + flex-grow 1 · basis 0 |
| `Button`(선택 완료) | `variant="filled-primary"` `className="flex-1"` `isDisabled={!selectedPlanId}` `onClick` | `hierarchy=primary` + flex-grow 1 · basis 0. `isDisabled` 는 PRD FR-4.4 |
| `OSBarBottomNavigation` | 없음 (기본값) | 위와 같음 |

## 필요하지만 없는 토큰

없음. 이 화면의 레이아웃 값 전부가 기존 토큰으로 덮인다. `/sync-tokens` 불필요.

## 검증

| 항목 | 결과 |
|---|---|
| 레이어 3 hook (파일 쓰기) | 통과. `PlanSelectionScreen.tsx` · `PlanSelectionScreen.stories.tsx` 최초 작성 시 raw px 2건이 걸려 차단됐고(주석 안의 "24px"·"18px" 표기), 단위 표기를 "크기 24"·"크기 18" 로 고쳐 재작성 후 통과 |
| `npm run typecheck` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| `npm run build` | 아래 [검증 실행 로그](#검증-실행-로그) 참조 |
| 스크린샷 대조 | `get_screenshot`(27683:3204) 과 구성 요소·간격·문구 1:1 대조 — 상태바 → 헤더("요금제 선택") → 탭(5G 선택) → 타이틀 2줄 → 리스트 3행(1행 선택) → 뒤로가기/선택 완료 버튼(활성) → 홈 인디케이터. 일치 |

### 검증 실행 로그

```
$ npm run typecheck
> tsc -b --noEmit
(출력 없음, exit 0)

$ npm run build
> tsc -b && vite build
✓ 58 modules transformed.
dist/index.html                  0.42 kB │ gzip:  0.28 kB
dist/assets/index-Dxuqy3pB.css  32.56 kB │ gzip:  6.46 kB
dist/assets/index-CNqnOjDE.js  266.90 kB │ gzip: 84.82 kB
✓ built in 1.03s
(exit 0)
```
