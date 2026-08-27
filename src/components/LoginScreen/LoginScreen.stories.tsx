import type { Meta, StoryObj } from '@storybook/react';
import { LoginScreen } from './LoginScreen';

/** Figma `page/Login` (node 27818:7071). */
const FIGMA_URL =
  'https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27818-7071';

const meta = {
  title: 'Components/LoginScreen',
  component: LoginScreen,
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
          'Figma `page/Login` (node 27818:7071). 아이디·비밀번호 로그인 화면입니다. ' +
          '새로 만든 시각 컴포넌트는 없습니다 — `OSBarTopNavigation` · `Header` · `TextSetTitle` · ' +
          '`TextFieldText` · `TextFieldPassword` · `TextButton` · `Button` · `OSBarBottomNavigation` ' +
          '기존 컴포넌트 7종을 그대로 조립합니다. 근거는 `LoginScreen.design.md` 에 있습니다.\n\n' +
          '뒤로가기 아이콘과 "아이디 · 비밀번호 찾기" 링크는 Figma 에 이동 대상을 정하는 프로토타입 ' +
          '연결이 없어 상호작용을 넣지 않았습니다. 로그인 버튼은 FR-1.3 에 따라 아이디·비밀번호가 ' +
          '모두 채워졌을 때만 활성화됩니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onSignupClick: { control: false, description: '회원가입 버튼 클릭 핸들러. 넘기지 않으면 무동작.' },
    onLoginClick: {
      control: false,
      description:
        '로그인 버튼 클릭 핸들러. 아이디·비밀번호가 모두 채워졌을 때만 호출됩니다(FR-1.3).',
    },
  },
} satisfies Meta<typeof LoginScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 기본 상태 그대로 — `get_screenshot`(27818:7071) 과 같은 모습입니다. */
export const Default: Story = {};
