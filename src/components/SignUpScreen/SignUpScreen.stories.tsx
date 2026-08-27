import type { Meta, StoryObj } from '@storybook/react';
import { SignUpScreen } from './SignUpScreen';

/** Figma `page/Login/SignIn` (node 27821:7158) — PRD 상 "회원가입" 화면. */
const FIGMA_URL =
  'https://www.figma.com/design/rhdrkQAD0hQjN2rL0QEvjy/%EA%B3%B5%EC%9C%A0%EC%9A%A9--LG%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4--%EC%8B%A4%EC%8A%B5%EC%9E%90%EB%A3%8C-%EA%B3%BC%EC%A0%95-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B2%84%EC%A0%84--%EB%B3%B5%EC%82%AC-?node-id=27821-7158';

const meta = {
  title: 'Components/SignUpScreen',
  component: SignUpScreen,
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
          'Figma `page/Login/SignIn`(node 27821:7158). 레이어 이름은 SignIn 이지만 실측 내용(타이틀 ' +
          '"회원가입", CTA "회원가입")은 PRD Screen 2 회원가입 화면입니다. 새로 만든 시각 컴포넌트는 ' +
          '없습니다 — `OSBarTopNavigation` · `Header` · `TextSetTitle` · `TextFieldText` · ' +
          '`TextFieldPassword` · `Button` 기존 컴포넌트 6종을 그대로 조립합니다. 근거는 ' +
          '`SignUpScreen.design.md` 에 있습니다.\n\n' +
          '뒤로가기 아이콘은 Figma 에 이동 대상을 정하는 프로토타입 연결이 없어 상호작용을 넣지 ' +
          '않았습니다. 아이디 필드 하단 도움말/에러 영역은 `idSupportingText` prop 으로 자리만 열려 ' +
          '있습니다(FR-2.1, 실제 중복 검증 로직은 없음). 회원가입 버튼은 FR-2.3 에 따라 아이디·비밀번호가 ' +
          '모두 채워졌을 때만 활성화됩니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    idSupportingText: {
      control: 'text',
      description:
        '아이디 필드 하단 도움말/에러 메시지 영역(FR-2.1). 실제 중복 검증 로직은 없고 표시 자리만 엽니다.',
    },
    onSignUpComplete: {
      control: false,
      description:
        '회원가입 버튼 클릭 핸들러. 아이디·비밀번호가 모두 채워졌을 때만 호출됩니다(FR-2.3). ' +
        '약관 동의 화면으로의 이동(FR-2.4)은 이 컴포넌트가 하지 않습니다.',
    },
  },
} satisfies Meta<typeof SignUpScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 기본 상태 그대로 — `get_screenshot`(27821:7158) 과 같은 모습입니다. */
export const Default: Story = {};

/** FR-2.1 도움말/에러 자리에 문구를 넣은 예시입니다. Figma 에는 없는 상태이며 prop 동작 확인용입니다. */
export const WithIdSupportingText: Story = {
  args: {
    idSupportingText: '이미 사용 중인 아이디입니다',
  },
};
