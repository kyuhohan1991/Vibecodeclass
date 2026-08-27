import { Button } from '../Button/Button';
import { Header } from '../Header/Header';
import { Icon } from '../Icon/Icon';
import { OSBarBottomNavigation } from '../OSBarBottomNavigation/OSBarBottomNavigation';
import { OSBarTopNavigation } from '../OSBarTopNavigation/OSBarTopNavigation';
import { TextSetTitle } from '../TextSetTitle/TextSetTitle';

export interface LoginErrorScreenProps {
  /**
   * "다시 시도"(Button, hierarchy=primary) 클릭 핸들러. FR-5.2: 로그인 화면으로
   * 복귀하는 것은 이 컴포넌트의 책임이 아니다 — 실제 이동·입력값 초기화는 호출부가
   * 처리한다. 이 컴포넌트는 노드 29865:594 의 시각·클릭 신호만 다룬다 (원칙 2).
   */
  onRetry?: () => void;
  /**
   * "비밀번호 찾기"(Button, hierarchy=secondary) 클릭 핸들러. FR-5.4: 실제 이동
   * 플로우는 범위 밖이다. Figma 에 이 버튼의 이동 대상을 정하는 프로토타입 연결이
   * 없어, 목적지를 이 컴포넌트가 지어내지 않는다 (`LoginScreen` 의
   * `onSignupClick` 과 같은 판단, 원칙 1).
   */
  onFindPassword?: () => void;
}

/**
 * Figma `page/Login/Error` (node 29865:594).
 * 값 대조표와 판단 근거는 `LoginErrorScreen.design.md` 에 있다.
 *
 * ## 새로 만든 시각 컴포넌트가 없다
 * Figma 트리의 인스턴스 6종이 `src/components` 의 기존 컴포넌트와 1:1 로 맞아
 * 전부 재사용했다 (원칙 2). 이 파일이 직접 그리는 것은 Figma 의 **레이아웃
 * 프레임**(`Contents` 29865:693 · `Bottom` 29865:694 · `CTA` 29865:705)뿐이고,
 * 그 프레임들의 시각 값은 패딩·간격뿐이다.
 *
 * ## FR-5.1 — 아이디/비밀번호 중 무엇이 틀렸는지 특정하지 않는다
 * Figma 문구 "아이디 또는 비밀번호를 확인해 주세요"를 그대로 옮겼다. 어느 쪽이
 * 틀렸는지 구분하는 로직·분기를 추가하지 않았다 — 추가하면 오히려 FR-5.1 위반이다.
 *
 * ## FR-5.3(계정 보호 잠금 안내)은 구현하지 않았다
 * `get_metadata`(29865:594) 에는 이 화면 프레임이 하나뿐이고, 잠금 안내를 나타내는
 * 형제 variant 나 별도 상태가 없다. 지어내지 않고 `LoginErrorScreen.design.md` 의
 * "불명확한 값"에 보고했다 (원칙 1).
 *
 * ## 텍스트 중앙 정렬은 `TextSetTitle` 에 `className="text-center"` 로 준다
 * Figma `get_design_context`(29865:701) 는 `TextSetTitle` 래퍼에 `text-center` 를
 * 방출한다 (`LoginScreen` 의 좌측 정렬 사용과 다른 인스턴스별 오버라이드). `TextSetTitle`
 * 의 두 `<p>` 는 자체 `text-align` 을 선언하지 않으므로, 이 호출부가 `className` 으로
 * `text-center` 를 얹으면 상속으로 두 줄 모두 가운데 정렬된다. `TextSetTitle.tsx` 에
 * 새 prop·variant 를 추가하지 않았다 — 이미 `HTMLAttributes` 를 상속해 `className` 을
 * 받는 기존 경로를 썼다 (원칙 2, 3).
 *
 * ## Contents 레이아웃
 * `get_design_context`(29865:693) 가 `flex-1 flex-col items-center justify-center
 * gap-16 overflow-clip px-20` 을 방출한다. 아이콘 24 와 `TextSetTitle` 사이 간격은
 * Figma 변수 없는 실측이지만 `spacing.tokens.css` 의 `--spacing-16` 주석이 이미
 * *"아이콘 ↔ 텍스트 간격"* 이라고 이 용도를 지목한다 — 새 토큰 없이 재사용.
 *
 * ## 에러 아이콘 색
 * `get_variable_defs`(29865:594) 가 Figma 변수 `icon/negative` 를 방출하고, 이 화면에
 * 그 값을 쓸 다른 요소가 없다 — `Icon/circle-fill` 인스턴스에 바인딩된 것으로 판단했다.
 * `colors.tokens.css` 의 `--color-icon-negative` 가 같은 Figma 변수 · 같은 값이라
 * `Icon` 의 기존 `color="negative"` 를 그대로 썼다 (원칙 2). `icon/status-negative`
 * (TextFieldTextSet 상태 아이콘 전용 축, 값이 다름)와는 혼동하지 않았다.
 *
 * ## 뒤로가기는 상호작용을 넣지 않았다
 * `Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
 * 아이콘으로 남는다(`Header.tsx` 자체 문서). Figma 에 이동 대상을 정하는 프로토타입
 * 연결이 없고, PRD FR-5.1~5.4 에도 뒤로가기 동작을 정하는 지시가 없다 — 지어내지
 * 않았다 (원칙 1). `LoginScreen` 과 같은 판단이다.
 *
 * ## CTA 두 버튼의 1:1 분할
 * `get_design_context`(29865:705) 가 두 `Button` 인스턴스에 `flex-1` (flex-grow 1 ·
 * flex-basis 0) 을 방출한다. `LoginScreen` 의 회원가입·로그인 버튼과 같은 근거다.
 */
export function LoginErrorScreen({ onRetry, onFindPassword }: LoginErrorScreenProps) {
  return (
    <div className="bg-bg-secondary flex min-h-dvh w-mobile-frame-width flex-col">
      {/* 29865:665 */}
      <OSBarTopNavigation />

      {/* 29865:684 — 이 화면은 타이틀이 없다. `get_design_context` 가
          `hasTitle={false}` 로 방출한다. */}
      <Header title="" hasTitle={false} />

      {/* Contents 29865:693 */}
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-16 overflow-hidden px-20">
        {/* 29865:699 */}
        <Icon name="circle-fill" color="negative" />

        {/* 29865:701 — size 생략(세트 기본값 xl). 방출된 타이포가 font/display/medium-strong ·
            font/body/large 로 xl 값과 일치한다. */}
        <TextSetTitle
          className="text-center"
          title="로그인하지 못했어요"
          description="아이디 또는 비밀번호를 확인해 주세요"
        />
      </div>

      {/* Bottom 29865:694 → CTA 29865:705 */}
      <div className="flex w-full flex-col overflow-hidden">
        <div className="flex w-full gap-8 px-20 pt-8 pb-20">
          {/* 29865:706 */}
          <Button variant="filled-secondary" className="flex-1" onClick={onFindPassword}>
            비밀번호 찾기
          </Button>
          {/* 29865:709 */}
          <Button variant="filled-primary" className="flex-1" onClick={onRetry}>
            다시 시도
          </Button>
        </div>
      </div>

      {/* 29865:695 */}
      <OSBarBottomNavigation />
    </div>
  );
}
