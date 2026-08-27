import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Header } from '../Header/Header';
import { OSBarBottomNavigation } from '../OSBarBottomNavigation/OSBarBottomNavigation';
import { OSBarTopNavigation } from '../OSBarTopNavigation/OSBarTopNavigation';
import { TextFieldPassword } from '../TextFieldPassword/TextFieldPassword';
import { TextFieldText } from '../TextFieldText/TextFieldText';
import { TextSetTitle } from '../TextSetTitle/TextSetTitle';

export interface SignUpScreenProps {
  /**
   * 아이디 필드 하단 도움말/에러 메시지 영역(`TextFieldText` 의 `supporting`).
   * FR-2.1(아이디 중복 여부 실시간 검증)의 **표시 자리만** 연다 — 실제 중복 검사
   * 호출은 이 컴포넌트가 하지 않는다. 넘기지 않으면 Figma 기본 상태와 같이
   * 아무 문구도 뜨지 않는다 (이 노드 27821:7164 는 도움말 단이 없다 — `get_metadata`
   * 실측 높이 86, `page/Login` 의 27818:7077(도움말 있음, 높이 115)과 다르다).
   *
   * `TextFieldText.isError` 로 빨간 테두리를 켜지 않은 이유: 그 축은 Figma 세트에
   * `isDisabled=true` 와 짝지어진 조합(`13:2204`)으로만 존재하고, 활성(입력 가능) 상태
   * 그대로 에러 테두리만 켜는 variant 가 Figma 에 없다. 없는 조합을 지어내지 않았다
   * (원칙 1). 그래서 이 슬롯은 문구만 바꾸는 자리이고, 시각적 에러 강조(테두리 색)는
   * 이 컴포넌트 범위에서 다루지 않는다.
   */
  idSupportingText?: ReactNode;
  /**
   * 회원가입 버튼 클릭 핸들러. 아이디·비밀번호 입력값을 그대로 넘긴다.
   * 실제 계정 생성 요청이나 화면 전환(FR-2.4, 약관 동의 화면으로 이동)은 이
   * 컴포넌트의 책임이 아니다 — `LoginScreen` 의 `onLoginClick` 과 같은 패턴이다.
   *
   * FR-2.3(모든 필수 필드가 유효하게 입력된 경우에만 활성화)에 따라 아이디·비밀번호
   * 중 하나라도 비어 있으면 버튼이 `isDisabled` 라 이 핸들러가 호출되지 않는다.
   */
  onSignUpComplete?: (id: string, password: string) => void;
}

/**
 * Figma `page/Login/SignIn` (node 27821:7158).
 * 레이어 이름은 `SignIn` 이지만 `get_screenshot` 실측 내용은 타이틀 "회원가입",
 * CTA 문구 "회원가입" — PRD Screen 2(회원가입) 화면이다. 값 대조표와 판단 근거는
 * `SignUpScreen.design.md` 에 있다.
 *
 * ## 새로 만든 시각 컴포넌트가 없다
 * Figma 트리의 인스턴스 6종이 `src/components` 의 기존 컴포넌트와 1:1 로 맞아
 * 전부 재사용했다 (원칙 2). `LoginScreen`(27818:7071)과 레이아웃 구조가 거의 같다 —
 * 차이는 타이틀이 1줄이라는 것과 하단이 버튼 1개(회원가입)뿐이고
 * "아이디·비밀번호 찾기" `TextButton` 이 없다는 것뿐이다.
 *
 * ## 세로 배치는 전부 flex column 이다. 절대 좌표가 없다
 * `LoginScreen` 과 같은 이유로 Figma 의 y 좌표를 옮기지 않았다. 프레임마다 선언된
 * 패딩·간격을 토큰 유틸리티로 그대로 옮기면 같은 좌표가 나온다.
 *
 * | Figma 노드 | 선언된 값 | 이 파일 |
 * |---|---|---|
 * | `Contents` 27821:7161 | padding-top 40 · left/right 20 | `pt-40 px-20` |
 * | `Fields` 27821:7163 | padding-top 64 · gap 40 | `pt-64 gap-40` |
 * | `CTA` 27821:7170 | padding-top 8 · left/right 20 · bottom 20 | `pt-8 px-20 pb-20` |
 *
 * 이 값 4개 전부 `LoginScreen` 이 이미 같은 Figma 변수로 재사용한 토큰이다.
 * 새로 추가한 토큰은 없다.
 *
 * ## 하나뿐인 CTA 버튼의 폭
 * `get_design_context(27821:7170)` 가 Button 인스턴스에 `flex-grow:1 flex-shrink:0
 * flex-basis:0` 을 방출한다. `LoginScreen` 의 두 버튼과 같은 근거로 `flex-1` 을 준다.
 * `Button` 은 Figma 의 hug 를 옮겨 `inline-flex` 라서, 늘리는 것은 이 호출부의 몫이다.
 *
 * ## 폭·높이
 * `LoginScreen` 과 같다 — `w-mobile-frame-width` (`OSBarTopNavigation` · `Header` ·
 * `OSBarBottomNavigation` 이 이미 고정), 높이는 `min-h-dvh`.
 *
 * ## 뒤로가기는 켜지 않았다
 * `Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
 * 아이콘으로 남는다(`Header.tsx` 자체 문서). Figma 에 이 화면 뒤로가기의 이동 대상을
 * 정하는 프로토타입 연결이 없고, 이번 요청 범위에도 그 동작을 정하는 지시가 없다 —
 * 지어내지 않았다 (원칙 1). PRD 요구사항("뒤로가기 버튼 포함")은 시각적 존재이지
 * 동작 지정이 아니다.
 *
 * ## FR-2.1 — 실시간 중복 검증은 자리만 연다
 * 아이디 필드 하단에 `idSupportingText` prop 을 열어 `TextFieldText.supporting` 으로
 * 그대로 넘긴다. 실제 API 호출·디바운스·중복 판정 로직은 이 컴포넌트에 없다 —
 * 지어낸 API 연동을 넣지 않는다 (원칙 1). 넘기지 않으면 Figma 기본 상태(도움말 없음)
 * 와 같다.
 *
 * ## FR-2.2(비밀번호 보안 강도 가이드)는 넣지 않았다
 * `get_design_context`(27821:7165)·`get_screenshot` 어디에도 강도 게이지·안내 문구가
 * 없다. 비밀번호 필드는 라벨·마스킹 입력줄·표시전환 아이콘뿐이고 하단 보조 단
 * 자체가 없다(`TextField/Password` 인스턴스 27821:7165 는 `supporting` 미사용).
 * Figma 에 없는 UI 를 지어내지 않았다 (원칙 1).
 *
 * ## FR-2.3 — 두 필드가 모두 채워졌을 때만 CTA 가 활성화된다
 * 아이디·비밀번호를 이 컴포넌트가 controlled 로 들고 있고, 회원가입 `Button` 의
 * `isDisabled` 를 `id === '' || password === ''` 로 계산한다. `LoginScreen` 의
 * FR-1.3 처리와 같은 판단이다.
 *
 * ## FR-2.4 — 완료 후 이동은 이 컴포넌트가 하지 않는다
 * `onSignUpComplete` 콜백에 아이디·비밀번호 값만 넘긴다. 약관 동의 화면으로의 실제
 * 라우팅은 호출부의 책임이다 (`LoginScreen.onLoginClick` 과 같은 패턴, 원칙 2).
 *
 * ## 아이디 라벨의 `*` 가 꺼진 근거 · 비밀번호는 켜진 근거
 * `TextFieldText.design.md` · `TextFieldPassword.design.md` 가 이미 정리한 축이다.
 * `get_design_context(27821:7164)` 의 라벨 content 안에 텍스트 노드가 하나뿐이라
 * `required={false}`. `get_design_context(27821:7165)` 는 라벨 옆에 `text/brand` 색의
 * "*" 노드가 있어 기본값 `true` 그대로 둔다.
 *
 * ## `<form>` 을 두지 않았다
 * `Button` 기본값인 `type="button"` 그대로다. `<form>` 으로 감싸면 Enter 제출이
 * 생기는데, 요청 범위 밖의 동작 추가다 (원칙 3).
 */
export function SignUpScreen({ idSupportingText, onSignUpComplete }: SignUpScreenProps) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const canSubmit = id !== '' && password !== '';

  return (
    <div className="bg-bg-secondary flex min-h-dvh w-mobile-frame-width flex-col">
      {/* 27821:7159 */}
      <OSBarTopNavigation />

      {/* 27821:7160 — 이 화면은 헤더 자체에 타이틀이 없다. 타이틀은 Contents 안의
          TextSetTitle 이 그린다. `get_design_context` 가 `hasTitle={false}` 로 방출한다. */}
      <Header title="" hasTitle={false} />

      {/* Contents 27821:7161 */}
      <div className="flex flex-1 flex-col items-start px-20 pt-40">
        {/* 27821:7162 — size=xl (세트 기본값). description 없음. 1줄. */}
        <TextSetTitle title="회원가입" />

        {/* Fields 27821:7163 */}
        <div className="flex w-full flex-col gap-40 pt-64">
          {/* 27821:7164 */}
          <TextFieldText
            label="아이디"
            required={false}
            supporting={idSupportingText}
            input={{
              id: 'signup-id',
              name: 'username',
              value: id,
              placeholder: '아이디를 입력해 주세요',
              autoComplete: 'username',
              onChange: (event) => setId(event.target.value),
            }}
            onClear={() => setId('')}
          />

          {/* 27821:7165 — placeholder 를 넘기지 않는다. Figma 의 "● ● ● ● ● ●" 는
              값이 채워진 필드를 그린 샘플이지 안내 문구가 아니다. */}
          <TextFieldPassword
            label="비밀번호"
            input={{
              id: 'signup-password',
              name: 'new-password',
              value: password,
              autoComplete: 'new-password',
              onChange: (event) => setPassword(event.target.value),
            }}
            onClear={() => setPassword('')}
          />
        </div>
      </div>

      {/* Bottom 27821:7166 → 27821:7169 → CTA 27821:7170 */}
      <div className="flex w-full flex-col">
        <div className="flex w-full items-start px-20 pt-8 pb-20">
          {/* 27821:7171 — FR-2.3: 두 필드가 모두 채워졌을 때만 활성화 */}
          <Button
            variant="filled-secondary"
            className="flex-1"
            isDisabled={!canSubmit}
            onClick={() => onSignUpComplete?.(id, password)}
          >
            회원가입
          </Button>
        </div>
      </div>

      {/* 27821:7173 */}
      <OSBarBottomNavigation />
    </div>
  );
}
