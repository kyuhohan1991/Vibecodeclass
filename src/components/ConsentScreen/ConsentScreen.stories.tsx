import type { Meta, StoryObj } from '@storybook/react';
import { ConsentScreen } from './ConsentScreen';

/** Figma `page/Consent` (node 27683:3187). */
const FIGMA_URL =
  'https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27683-3187';

const meta = {
  title: 'Components/ConsentScreen',
  component: ConsentScreen,
  // 컴포넌트가 폭 402(w-mobile-frame-width) 를 스스로 고정하므로 캔버스 여백 없이 보여줍니다.
  parameters: {
    layout: 'fullscreen',
    // @storybook/addon-designs — Design 탭에 Figma 노드를 그대로 띄웁니다.
    design: {
      type: 'figma',
      url: FIGMA_URL,
    },
    docs: {
      description: {
        component:
          'Figma `page/Consent` (node 27683:3187). 약관 동의 화면입니다. 새로 만든 시각 ' +
          '컴포넌트는 없습니다 — `OSBarTopNavigation` · `Header` · `TextSetTitle` · `ListCheckbox` · ' +
          '`Button` · `OSBarBottomNavigation` 기존 컴포넌트 6종을 그대로 조립합니다. 근거는 ' +
          '`ConsentScreen.design.md` 에 있습니다.\n\n' +
          '**FR-3.1** 전체 동의는 4개 약관을 일괄 선택/해제합니다. **FR-3.2·FR-3.4** CTA(`동의하고 ' +
          '계속하기`)는 필수 약관 3개가 모두 동의됐을 때만 활성화되고, 선택 약관(마케팅)은 이 조건에 ' +
          '들어가지 않습니다. **FR-3.3** 각 약관 행을 탭하면 `onTermClick(termId)` 가 호출됩니다 — ' +
          '실제 상세 콘텐츠·페이지는 이 컴포넌트 범위 밖이라 렌더하지 않습니다.\n\n' +
          '전체 동의 행의 라벨("전체 동의")은 Figma 원본에는 placeholder(`"타이틀 영역입니다."`)만 ' +
          '있고 실제 문구가 없어, PRD 명시 문구 사용을 사용자에게 확인한 뒤 채택했습니다. 자세한 ' +
          '내용은 `ConsentScreen.design.md` 의 "불명확한 값(해소됨)" 절을 참고하세요.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onBackClick: { control: false, description: '헤더 뒤로가기 클릭 핸들러. 넘기지 않으면 무동작.' },
    onTermClick: {
      control: false,
      description:
        '약관 항목(4개) 탭 핸들러. FR-3.3 — termId 만 전달하고 상세 콘텐츠는 렌더하지 않습니다.',
    },
    onAgreeComplete: {
      control: false,
      description:
        'CTA 클릭 핸들러. 필수 약관 3개가 모두 동의됐을 때만 호출됩니다(FR-3.2). ' +
        '마케팅(선택) 동의 여부를 marketingConsent 로 전달합니다(FR-3.4·FR-3.5).',
    },
  },
} satisfies Meta<typeof ConsentScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 기본 상태 그대로 — `get_screenshot`(27683:3187) 과 같은 모습입니다. */
export const Default: Story = {};

/**
 * 콜백 3개를 전부 로그로 확인하는 예시입니다. 실제 라우팅·상세 페이지·프로필
 * 저장은 이 컴포넌트의 책임이 아니라 호출부가 정합니다(FR-3.3·FR-3.5, 원칙 2).
 */
export const WithHandlers: Story = {
  args: {
    onBackClick: () => console.log('[ConsentScreen] back'),
    onTermClick: (termId) => console.log('[ConsentScreen] term click:', termId),
    onAgreeComplete: (marketingConsent) =>
      console.log('[ConsentScreen] agree complete. marketingConsent =', marketingConsent),
  },
};
