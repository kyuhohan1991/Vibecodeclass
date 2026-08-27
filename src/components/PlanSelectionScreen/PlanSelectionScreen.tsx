import type { KeyboardEvent } from 'react';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Header } from '../Header/Header';
import { ListRadio } from '../ListRadio/ListRadio';
import { OSBarBottomNavigation } from '../OSBarBottomNavigation/OSBarBottomNavigation';
import { OSBarTopNavigation } from '../OSBarTopNavigation/OSBarTopNavigation';
import { Tab } from '../Tab/Tab';
import { TextSetTitle } from '../TextSetTitle/TextSetTitle';

/** Figma `Tab` (27683:3207) 인스턴스가 재정의하는 라벨 3개. FR-4.1 순서 그대로다. */
const TAB_LABELS = ['5G', 'LTE', '알뜰폰'] as const;

/**
 * `Plans`(27683:3210) 안의 `List/Radio` 인스턴스 3개.
 *
 * ## 제목이 셋 다 "타이틀 영역입니다." 인 이유 — 지어내지 않았다
 * `get_design_context`(27683:3204) 가 세 인스턴스(27683:3211 · 3212 · 3213) 전부에서
 * 방출한 텍스트가 이 문자열 하나뿐이다. Figma 컴포넌트 세트의 기본 placeholder 이며,
 * 이 화면 인스턴스가 그 값을 재정의하지 않았다 — 즉 **이 프레임 안에는 실제 요금제명이
 * 없다.** PRD FR-4.3(요금제명·월 요금·주요 혜택)이 요구하는 나머지 두 필드도 마찬가지다:
 * 각 인스턴스의 `Text Set Title` 은 `description={false}` 로 방출되어 보조 텍스트 자리
 * 자체가 렌더되지 않는다(`ListRadio.tsx` 가 이미 같은 판단을 내렸다 — `description` 을
 * 열면 행 높이가 깨진다). 실제 상품명·금액·혜택 문구를 지어 넣지 않았다. (원칙 1)
 *
 * ## 탭 3개가 같은 목록을 쓰는 이유 — Figma에 탭별 데이터가 없다
 * 이 프레임은 `5G` 탭이 선택된 스냅샷 하나만 담고 있고, `LTE`·`알뜰폰` 선택 시의
 * 목록 내용을 정의하는 다른 노드가 이 노드 범위 안에 없다. FR-4.2(탭 전환 시 카테고리별
 * 리스트 갱신)를 만족시키려고 LTE·알뜰폰 전용 상품명을 새로 짓지 않았다 — 세 탭 모두
 * 이 배열 하나를 공유한다. 탭을 바꾸면 선택 상태만 이 배열의 첫 항목으로 초기화된다
 * (아래 `PlanSelectionScreen` 의 `handleSelectTab` 참조). 실제 카테고리별 데이터가
 * 채워지면 이 배열을 탭 인덱스별 배열로 나누면 된다.
 */
const PLAN_ITEMS = [
  { id: 'plan-1', title: '타이틀 영역입니다.' },
  { id: 'plan-2', title: '타이틀 영역입니다.' },
  { id: 'plan-3', title: '타이틀 영역입니다.' },
] as const;

export interface PlanSelectionScreenProps {
  /**
   * 뒤로가기(27683:3216, `hierarchy=secondary`) 클릭 핸들러. Header 의 뒤로가기
   * 아이콘과 하단 "뒤로가기" 버튼 둘 다에 연결한다 — Figma 에 두 진입점이 각각 다른
   * 동작을 한다는 근거가 없어 같은 핸들러를 공유한다. (원칙 1)
   */
  onBack?: () => void;
  /**
   * 선택 완료(27683:3217, `hierarchy=primary`) 클릭 핸들러. 선택된 요금제의 `id` 를
   * 넘긴다. FR-4.4 에 따라 요금제가 선택된 상태에서만 버튼이 활성화되어 호출된다.
   * 실제 화면 전환·상태 유지는 이 컴포넌트 범위 밖이다 (FR-4.5·FR-4.6).
   */
  onSelectComplete?: (planId: string) => void;
}

/**
 * Figma `page/List` (node 27683:3204).
 * 값 대조표와 판단 근거는 `PlanSelectionScreen.design.md` 에 있다.
 *
 * ## 새로 만든 시각 컴포넌트가 없다
 * Figma 트리의 인스턴스 전부가 `src/components` 의 기존 컴포넌트와 1:1 로 맞아
 * 전부 재사용했다 (원칙 2) — `OSBarTopNavigation` · `Header` · `Tab` · `TextSetTitle`
 * (`size="lg"`) · `ListRadio` × 3 · `Button` × 2 · `OSBarBottomNavigation`.
 * 이 파일이 직접 그리는 것은 Figma 의 **레이아웃 프레임 3개**(`Contents` 27683:3208 ·
 * `Plans` 27683:3210 · `Bottom`/`CTA` 27683:3214–3215)뿐이고, 그 프레임들의 시각 값은
 * 패딩·간격뿐이다 (`LoginScreen.tsx` 와 같은 성격).
 *
 * | Figma 노드 | 선언된 값 | 이 파일 |
 * |---|---|---|
 * | `Contents` 27683:3208 | padding-top 32 · left/right 20 | `pt-32 px-20` |
 * | `Plans` 27683:3210 | padding-top 16 | `pt-16` |
 * | `Bottom`/`CTA` 27683:3215 | padding 8·20·20 · gap 8 | `pt-8 px-20 pb-20 gap-8` |
 *
 * `Contents` 의 Figma 높이 590 은 제약이 아니라 874 − (62+56+49+83+34) 의 나머지라서
 * 높이 토큰이 아니라 `flex-1` 로 옮겼다 (`LoginScreen.tsx` 의 `Contents` 와 같은 판단).
 *
 * ## 하단 두 버튼의 1:1 분할은 Figma 가 지정한 값이다
 * `get_design_context`(27683:3215) 가 두 Button 인스턴스(27683:3216 · 3217)에
 * flex-grow 1 · flex-shrink 0 · flex-basis 0 을 방출한다. 추정이 아니다.
 * `LoginScreen.tsx` 의 CTA 와 같은 근거로 `flex-1` 을 호출부에서 지정한다.
 *
 * ## 폭·높이
 * 폭 402 는 `OSBarTopNavigation` · `Header` · `Tab` · `OSBarBottomNavigation` 네
 * 컴포넌트가 각각 `w-mobile-frame-width` 로 이미 고정한다. 이 루트도 같은 토큰을 써서
 * 가운데 `Contents` · `Bottom` 이 같은 폭을 갖는다. 높이 874 는 기기 화면 높이라
 * 컴포넌트가 정할 값이 아니다. `LoginScreen.tsx` 가 이미 쓰는 `min-h-dvh` 로 옮겼다.
 *
 * ## `TextSetTitle` 크기 — `lg`
 * `get_design_context`(27683:3204) 는 이 타이틀을 별도 함수(`TextSetTitleLarge`,
 * Figma 노드 35:16086)로 방출하지만, 그 본문의 타이포(제목 크기 24·`font/title/large-strong`,
 * 보조 크기 18·Medium)가 이 저장소 `TextSetTitle` 의 `lg` variant(node 27683:4426)와
 * 정확히 같다 (`TextSetTitle.design.md` 매핑표 참조). `hasDescription={false}` 이므로
 * `description` 을 넘기지 않는다.
 *
 * ## FR-4.1 — 기본 탭 "5G"
 * `selectedTab` 초기값 0(`TAB_LABELS[0] = '5G'`). Figma 도 27683:3207 의 첫 번째
 * `Tab/ Item` 인스턴스에만 선택 표시선을 그린다.
 *
 * ## FR-4.2 — 탭 전환 시 리스트 갱신은 데이터가 없어 선택 상태만 초기화한다
 * `PLAN_ITEMS` 주석 참조. Figma 에 카테고리별로 다른 요금제 목록이 없어 세 탭이
 * 같은 배열을 공유한다. 탭을 바꾸면 `selectedPlanId` 를 그 배열의 첫 항목으로
 * 되돌려 "새 카테고리 진입" 을 흉내내지만, 실제 상품명·금액·혜택 차이는 지어내지
 * 않았다 — `PlanSelectionScreen.design.md` 의 "불명확한 값" 참조.
 *
 * ## FR-4.4 — 하나를 선택해야 "선택 완료" 가 활성화된다
 * `selectedPlanId` 를 이 컴포넌트가 `useState` 로 들고 있고, `ListRadio` 의
 * `isChecked` 를 그 값과 비교해 넘긴다. 초기값은 `PLAN_ITEMS[0].id` 다 — Figma
 * 27683:3211(`[List] Radio (selected)`)가 첫 번째 행을 이미 선택된 상태로 그리고,
 * 그때 "선택 완료" 버튼도 `filled-primary` 활성 색으로 렌더된다(`get_screenshot`
 * 확인). 라디오 그룹은 한 번 초기화되면 행 클릭으로 선택이 바뀔 뿐 "선택 없음"
 * 상태로 돌아가지 않으므로, `isDisabled={!selectedPlanId}` 는 이 초기값 유지 규칙과
 * 함께 FR-4.4(선택돼야 활성화)를 항상 만족시킨다. Figma 에 없는 "미선택" 스냅샷을
 * 지어내 기본값으로 쓰지 않았다 (원칙 1).
 *
 * ## `ListRadio` 그룹핑 — 이 화면이 호스트 역할을 담당한다
 * `ListRadio.design.md` 가 명시한 역할 분담대로, 그룹 시멘틱(`role="radiogroup"`)과
 * 각 행의 역할(`role="radio"` · `aria-checked`)·클릭 핸들러를 이 화면이 얹는다.
 * `ListRadio` 자신은 시각 표현만 갖는다.
 *
 * ## Header 뒤로가기 · 하단 "뒤로가기" 버튼
 * 둘 다 `onBack` 을 그대로 연결한다. Figma 에 두 진입점이 다른 동작을 한다는 근거가
 * 없다 (원칙 1). `onBack` 을 넘기지 않으면 `Header` 의 뒤로가기 아이콘은 상호작용 없는
 * 아이콘으로 남는다(`Header.tsx` 자체 문서) — 하단 버튼은 Figma 세트의 `isDisabled`
 * 축이 이 화면에서 관측되지 않아 항상 활성 상태다.
 */
export function PlanSelectionScreen({ onBack, onSelectComplete }: PlanSelectionScreenProps) {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(PLAN_ITEMS[0].id);

  const handleSelectTab = (index: number) => {
    setSelectedTab(index);
    // FR-4.2 — 카테고리 전환 시 선택 상태를 새 목록 기준으로 초기화한다.
    // 위 PLAN_ITEMS 주석 참조: 실제 카테고리별 목록이 없어 내용은 바뀌지 않는다.
    setSelectedPlanId(PLAN_ITEMS[0].id);
  };

  // WAI-ARIA radio 패턴 — Space·Enter 로 선택한다. 페이지 스크롤을 막기 위해
  // preventDefault 가 필요하다. `ListRadio` 는 이 키 처리를 갖지 않는다
  // (그림일 뿐이라는 설계, `ListRadio.design.md` 참조) — 호스트가 붙인다.
  // 같은 저장소 `ConsentScreen.tsx` 의 `onCheckboxKeyDown` 과 같은 패턴이다.
  const onRadioKeyDown = (activate: () => void) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      activate();
    }
  };

  return (
    <div className="bg-bg-secondary flex min-h-dvh w-mobile-frame-width flex-col">
      {/* 27683:3205 */}
      <OSBarTopNavigation />

      {/* 27683:3206 */}
      <Header title="요금제 선택" onSlotStartClick={onBack} />

      {/* 27683:3207 */}
      <Tab items={TAB_LABELS} selectedIndex={selectedTab} onSelect={handleSelectTab} />

      {/* Contents 27683:3208 */}
      <div className="flex w-full flex-1 flex-col items-start px-20 pt-32">
        {/* 27683:3209 */}
        <TextSetTitle
          size="lg"
          title={
            <>
              가입할 요금제를
              <br />
              선택해 주세요
            </>
          }
        />

        {/* Plans 27683:3210 */}
        <div role="radiogroup" aria-label="요금제 선택" className="flex w-full flex-col items-start pt-16">
          {PLAN_ITEMS.map((plan) => (
            <ListRadio
              key={plan.id}
              role="radio"
              aria-checked={selectedPlanId === plan.id}
              tabIndex={0}
              isChecked={selectedPlanId === plan.id}
              title={plan.title}
              onClick={() => setSelectedPlanId(plan.id)}
              onKeyDown={onRadioKeyDown(() => setSelectedPlanId(plan.id))}
            />
          ))}
        </div>
      </div>

      {/* Bottom 27683:3214 */}
      <div className="flex w-full flex-col">
        {/* CTA 27683:3215 */}
        <div className="flex w-full gap-8 px-20 pt-8 pb-20">
          {/* 27683:3216 */}
          <Button variant="filled-secondary" className="flex-1" onClick={onBack}>
            뒤로가기
          </Button>
          {/* 27683:3217 — FR-4.4: 요금제가 선택됐을 때만 활성화 */}
          <Button
            variant="filled-primary"
            className="flex-1"
            isDisabled={!selectedPlanId}
            onClick={() => selectedPlanId && onSelectComplete?.(selectedPlanId)}
          >
            선택 완료
          </Button>
        </div>
      </div>

      {/* 27683:3218 */}
      <OSBarBottomNavigation />
    </div>
  );
}
