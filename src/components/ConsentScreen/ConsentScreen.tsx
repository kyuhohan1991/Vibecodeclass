import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Button } from '../Button/Button';
import { Header } from '../Header/Header';
import { ListCheckbox } from '../ListCheckbox/ListCheckbox';
import { OSBarBottomNavigation } from '../OSBarBottomNavigation/OSBarBottomNavigation';
import { OSBarTopNavigation } from '../OSBarTopNavigation/OSBarTopNavigation';
import { TextSetTitle } from '../TextSetTitle/TextSetTitle';

/**
 * 필수 약관 3개 + 선택 약관 1개의 식별자. Figma 인스턴스 `27683:3196`~`3199` 의
 * 순서 그대로다 (서비스 이용약관 → 개인정보 수집·이용 → 고유식별정보 처리 → 마케팅).
 */
export type ConsentTermId =
  | 'serviceTerms'
  | 'privacyCollection'
  | 'uniqueIdProcessing'
  | 'marketing';

/** Figma `[List] Checkbox` 4행(`27683:3196`~`3199`)의 라벨 텍스트 그대로다. */
const REQUIRED_TERMS: ReadonlyArray<{ id: ConsentTermId; label: string }> = [
  { id: 'serviceTerms', label: '[필수] 서비스 이용약관' },
  { id: 'privacyCollection', label: '[필수] 개인정보 수집·이용 동의' },
  { id: 'uniqueIdProcessing', label: '[필수] 고유식별정보 처리 동의' },
];
const MARKETING_TERM = { id: 'marketing', label: '[선택] 마케팅 정보 수신 동의' } as const;

/**
 * Figma 노드 `27683:3193`(`List/Checkbox`)에는 `Text Set Title` 인스턴스가
 * 세트 기본값(placeholder) `"타이틀 영역입니다."`인 채로 비어 있어 실제 라벨
 * 문구가 없다. 사용자가 PRD 명시 문구 "전체 동의" 사용을 확인해 채택했다.
 * 근거는 `ConsentScreen.design.md` 의 "불명확한 값" 절 참조.
 */
const ALL_AGREE_LABEL = '전체 동의';

export interface ConsentScreenProps {
  /**
   * 헤더 뒤로가기 클릭 핸들러. 넘기지 않으면 뒤로가기 자리는 상호작용 없는
   * 아이콘으로 남는다 — `Header` 자체의 규칙이다. Figma 에 이동 대상을 정하는
   * 프로토타입 연결이 없어 목적지를 이 컴포넌트가 지어내지 않는다. (`LoginScreen`
   * 의 `onSlotStartClick` 미전달과 같은 판단, 원칙 1·2)
   */
  onBackClick?: () => void;
  /**
   * 약관 항목(4개)을 탭했을 때. FR-3.3 — 탭하면 상세 내용을 확인하는 기능이
   * 있으나, 실제 상세 콘텐츠·페이지 구현은 이 컴포넌트의 책임이 아니다. 어떤
   * 항목인지 `termId` 만 넘기고 이동은 상위가 정한다. 이 행은 체크박스이기도
   * 해서, 탭하면 체크 상태 토글과 이 콜백 호출이 함께 일어난다 — Figma 에 두
   * 동작을 가르는 별도 히트 영역이 없어(구분선·아이콘 모두 장식일 뿐 자체
   * 클릭 영역이 아니다) 한 탭에 묶었다. `ConsentScreen.design.md` 참조.
   */
  onTermClick?: (termId: ConsentTermId) => void;
  /**
   * CTA(`동의하고 계속하기`)를 눌렀을 때. FR-3.2 에 따라 필수 약관 3개가 모두
   * 동의된 경우에만 호출된다(그 전에는 버튼이 `isDisabled`). FR-3.4 에 따라
   * 선택 약관(마케팅) 동의 여부는 CTA 활성화 조건에 포함하지 않고, 그 값만
   * `marketingConsent` 로 넘긴다. FR-3.5(프로필 저장)와 실제 화면 전환은 이
   * 컴포넌트의 책임이 아니라 상위에 위임한다.
   */
  onAgreeComplete?: (marketingConsent: boolean) => void;
}

/**
 * Figma `page/Consent` (node 27683:3187).
 * 값 대조표와 판단 근거는 `ConsentScreen.design.md` 에 있다.
 *
 * 새로 만든 시각 컴포넌트가 없다 — `OSBarTopNavigation` · `Header` ·
 * `TextSetTitle` · `ListCheckbox` · `Button` · `OSBarBottomNavigation` 기존
 * 컴포넌트 6종을 그대로 조립한다. 이 파일이 직접 그리는 것은 레이아웃
 * 프레임(`Contents` 27683:3190 · `Agreements` 27683:3192 · `Bottom` 27683:3200 ·
 * `CTA` 27683:3201)의 패딩·간격뿐이다.
 *
 * ## 체크박스 행은 `ListCheckbox` 가 이미 `page/Consent` 를 겨냥해 갖춘 축이다
 * `ListCheckbox` 의 `size`(`compact`) · `hasIconEnd` · `hasDivider` 세 축은
 * `ListCheckbox.design.md` 가 이 화면(`27683:3193` · `27683:3196`~`3199`)을
 * 근거로 이미 추가해 둔 것이다. 전체동의 행은 `hasIconEnd={false}`(끝
 * 셰브론 없음, 기본 구분선 있음), 약관 4행은 `size="compact"` ·
 * `hasDivider={false}`(자체 구분선 없음, 기본 셰브론 있음) 다.
 *
 * ## FR-3.1 — 전체 동의가 4개를 일괄 선택/해제한다
 * `checked` 상태를 4개 키의 record 로 들고, 전체동의 행의 `isChecked` 는
 * "4개 모두 true" 로 계산한다(`allAgreed`). 전체동의를 탭하면 현재
 * `allAgreed` 의 반대값을 4개에 한 번에 쓴다.
 *
 * ## FR-3.2 · FR-3.4 — CTA 활성화는 필수 3개만 본다
 * `requiredAgreed`(서비스 이용약관 · 개인정보 수집·이용 · 고유식별정보 처리)
 * 가 모두 `true` 일 때만 CTA 의 `isDisabled` 가 풀린다. 마케팅(선택)은 이
 * 계산에 들어가지 않는다 — 동의 없이도 다음 단계로 진행할 수 있다.
 *
 * ## 각 약관 행의 시맨틱은 이 파일이 붙인다 — `ListCheckbox` 는 그림이다
 * `ListCheckbox.design.md` 의 책임 분리표대로, 체크박스 시맨틱
 * (`role="checkbox"` · `aria-checked`) · 그룹핑(`role="group"`) · 키보드 조작
 * (Space 토글)은 전부 호스트 몫이라 이 파일이 붙였다. 패턴은
 * `ListCheckbox.stories.tsx` 의 `Stacked` 스토리와 같다.
 *
 * ## 폭·배경·높이
 * `LoginScreen` 과 같은 판단이다 — 폭 402 는 `OSBarTopNavigation` · `Header` ·
 * `OSBarBottomNavigation` 이 각각 `w-mobile-frame-width` 로 고정하므로 루트도
 * 같은 토큰을 쓴다. 배경 `bg/secondary` → `bg-bg-secondary`. 높이 874 는 기기
 * 화면 높이라 컴포넌트가 정할 값이 아니라 `min-h-dvh` 로 옮겼다.
 */
export function ConsentScreen({ onBackClick, onTermClick, onAgreeComplete }: ConsentScreenProps) {
  const [checked, setChecked] = useState<Record<ConsentTermId, boolean>>({
    serviceTerms: false,
    privacyCollection: false,
    uniqueIdProcessing: false,
    marketing: false,
  });

  const requiredAgreed =
    checked.serviceTerms && checked.privacyCollection && checked.uniqueIdProcessing;
  const allAgreed = requiredAgreed && checked.marketing;

  const toggleTerm = (id: ConsentTermId) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const next = !allAgreed;
    setChecked({
      serviceTerms: next,
      privacyCollection: next,
      uniqueIdProcessing: next,
      marketing: next,
    });
  };

  const handleTermRowClick = (id: ConsentTermId) => {
    toggleTerm(id);
    onTermClick?.(id);
  };

  // WAI-ARIA checkbox 패턴 — Space 로 토글한다. 페이지 스크롤을 막기 위해
  // preventDefault 가 필요하다. `ListCheckbox` 는 이 키 처리를 갖지 않는다
  // (그림일 뿐이라는 설계, `ListCheckbox.design.md` 참조) — 호스트가 붙인다.
  const onCheckboxKeyDown = (activate: () => void) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === ' ') {
      event.preventDefault();
      activate();
    }
  };

  return (
    <div className="bg-bg-secondary flex min-h-dvh w-mobile-frame-width flex-col">
      {/* 27683:3188 */}
      <OSBarTopNavigation />

      {/* 27683:3189 — 이 화면은 타이틀이 없다. `get_design_context` 가
          `hasTitle={false} hasSlotEnd={false}` 로 방출한다. */}
      <Header title="" hasTitle={false} onSlotStartClick={onBackClick} />

      {/* Contents 27683:3190 */}
      <div className="flex flex-1 flex-col items-start px-20 pt-40">
        {/* 27683:3191 — size 생략(세트 기본값 xl). description 없음. 두 줄
            줄바꿈은 Figma 텍스트 노드의 내용이다(컴포넌트 속성 아님). */}
        <TextSetTitle
          title={
            <>
              서비스 이용을 위해
              <br />
              약관에 동의해 주세요
            </>
          }
        />

        {/* Agreements 27683:3192 */}
        <div role="group" aria-label="약관 동의" className="flex w-full flex-col items-start pt-40">
          {/* 전체 동의 27683:3193 — hasIconEnd=false(끝 셰브론 없음), hasDivider
              기본값 true(구분선 있음). FR-3.1: 4개 모두 동의된 상태만 checked. */}
          <ListCheckbox
            isChecked={allAgreed}
            title={ALL_AGREE_LABEL}
            hasIconEnd={false}
            role="checkbox"
            aria-checked={allAgreed}
            aria-label="전체 동의"
            tabIndex={0}
            onClick={toggleAll}
            onKeyDown={onCheckboxKeyDown(toggleAll)}
          />

          {/* Items 27683:3195 — 필수 약관 3개 + 선택 약관 1개.
              size="compact" hasDivider={false} — `27683:3196`~`3199` 그대로. */}
          {[...REQUIRED_TERMS, MARKETING_TERM].map((term) => (
            <ListCheckbox
              key={term.id}
              isChecked={checked[term.id]}
              title={term.label}
              size="compact"
              hasDivider={false}
              role="checkbox"
              aria-checked={checked[term.id]}
              tabIndex={0}
              onClick={() => handleTermRowClick(term.id)}
              onKeyDown={onCheckboxKeyDown(() => handleTermRowClick(term.id))}
            />
          ))}
        </div>
      </div>

      {/* Bottom 27683:3200 → CTA 27683:3201 */}
      <div className="flex w-full flex-col items-start px-20 pt-8 pb-20">
        {/* 27683:3202 — FR-3.2·FR-3.4: 필수 3개가 모두 동의됐을 때만 활성화.
            마케팅(선택) 동의 여부는 onAgreeComplete 로만 전달한다(FR-3.5는
            범위 밖). */}
        <Button
          variant="filled-primary"
          className="w-full"
          isDisabled={!requiredAgreed}
          onClick={() => onAgreeComplete?.(checked.marketing)}
        >
          동의하고 계속하기
        </Button>
      </div>

      {/* 27683:3203 */}
      <OSBarBottomNavigation />
    </div>
  );
}
