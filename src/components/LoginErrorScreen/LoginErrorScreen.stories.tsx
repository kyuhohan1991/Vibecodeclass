import type { Meta, StoryObj } from '@storybook/react';
import { LoginErrorScreen } from './LoginErrorScreen';

/** Figma `page/Login/Error` (node 29865:594). */
const FIGMA_URL =
  'https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=29865-594';

const meta = {
  title: 'Components/LoginErrorScreen',
  component: LoginErrorScreen,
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
          'Figma `page/Login/Error` (node 29865:594). 로그인 실패 안내 화면입니다. ' +
          '새로 만든 시각 컴포넌트는 없습니다 — `OSBarTopNavigation` · `Header` · `Icon` · ' +
          '`TextSetTitle` · `Button` · `OSBarBottomNavigation` 기존 컴포넌트 6종을 그대로 ' +
          '조립합니다. 근거는 `LoginErrorScreen.design.md` 에 있습니다.\n\n' +
          'FR-5.1 에 따라 아이디/비밀번호 중 무엇이 틀렸는지 구분하지 않습니다. ' +
          '뒤로가기 아이콘은 Figma 에 이동 대상을 정하는 프로토타입 연결이 없어 상호작용을 ' +
          '넣지 않았습니다. FR-5.3(계정 보호 잠금 안내)은 Figma 에 해당 variant 가 없어 ' +
          '구현하지 않았습니다 — `LoginErrorScreen.design.md` 의 "불명확한 값" 참조.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onFindPassword: {
      control: false,
      description: '"비밀번호 찾기" 클릭 핸들러(FR-5.4). 넘기지 않으면 무동작. 실제 이동은 범위 밖.',
    },
    onRetry: {
      control: false,
      description: '"다시 시도" 클릭 핸들러(FR-5.2). 넘기지 않으면 무동작. 실제 이동·초기화는 범위 밖.',
    },
  },
} satisfies Meta<typeof LoginErrorScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 기본 상태 그대로 — `get_screenshot`(29865:594) 과 같은 모습입니다. */
export const Default: Story = {};
