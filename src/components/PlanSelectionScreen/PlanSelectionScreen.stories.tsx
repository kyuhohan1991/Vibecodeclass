import type { Meta, StoryObj } from '@storybook/react';
import { PlanSelectionScreen } from './PlanSelectionScreen';

/** Figma `page/List` (node 27683:3204). */
const FIGMA_URL =
  'https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27683-3204';

const meta = {
  title: 'Components/PlanSelectionScreen',
  component: PlanSelectionScreen,
  // 컴포넌트가 폭을 스스로 고정하므로(w-mobile-frame-width) 캔버스 여백 없이 보여줍니다.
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
          'Figma `page/List` (node 27683:3204). 요금제 선택 화면입니다. ' +
          '새로 만든 시각 컴포넌트는 없습니다 — `OSBarTopNavigation` · `Header` · `Tab` · ' +
          '`TextSetTitle` · `ListRadio` · `Button` · `OSBarBottomNavigation` 기존 컴포넌트 ' +
          '7종을 그대로 조립합니다. 근거는 `PlanSelectionScreen.design.md` 에 있습니다.\n\n' +
          '**불명확한 값**: Figma 의 요금제 목록 항목은 3개 모두 placeholder 문구' +
          '("타이틀 영역입니다.")이고 월 요금·주요 혜택 텍스트 자리 자체가 없습니다. ' +
          'LTE·알뜰폰 탭 전용 목록도 Figma 에 정의돼 있지 않아 세 탭이 같은 목록을 ' +
          '공유합니다. 실제 상품명·금액·혜택 문구는 지어내지 않았습니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onBack: {
      control: false,
      description: 'Header 뒤로가기 아이콘과 하단 "뒤로가기" 버튼 클릭 핸들러. 둘이 공유합니다.',
    },
    onSelectComplete: {
      control: false,
      description:
        '"선택 완료" 버튼 클릭 핸들러. 선택된 요금제의 id 를 받습니다(FR-4.4에 따라 ' +
        '요금제가 선택된 상태에서만 호출됩니다).',
    },
  },
} satisfies Meta<typeof PlanSelectionScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 기본 상태 그대로 — `get_screenshot`(27683:3204) 와 같은 모습입니다(5G 탭, 첫 항목 선택). */
export const Default: Story = {};
