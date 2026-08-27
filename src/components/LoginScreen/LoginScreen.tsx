import { useState } from 'react';
import { Button } from '../Button/Button';
import { Header } from '../Header/Header';
import { OSBarBottomNavigation } from '../OSBarBottomNavigation/OSBarBottomNavigation';
import { OSBarTopNavigation } from '../OSBarTopNavigation/OSBarTopNavigation';
import { TextButton } from '../TextButton/TextButton';
import { TextFieldPassword } from '../TextFieldPassword/TextFieldPassword';
import { TextFieldText } from '../TextFieldText/TextFieldText';
import { TextSetTitle } from '../TextSetTitle/TextSetTitle';

export interface LoginScreenProps {
  /**
   * 회원가입 버튼(27818:7151, `hierarchy=secondary`) 클릭 핸들러.
   * 넘기지 않으면 버튼은 보이되 아무 동작도 하지 않는다 — Figma 에 이 버튼의 이동
   * 대상을 정하는 프로토타입 연결이 없어, 목적지를 이 컴포넌트가 지어내지 않는다.
   * (`Header` 의 `onSlotStartClick` 과 같은 판단, 원칙 1·2)
   */
  onSignupClick?: () => void;
  /**
   * 로그인 버튼(27818:7152, `hierarchy=primary`) 클릭 핸들러. 아이디·비밀번호 입력값을
   * 그대로 넘긴다. 실제 인증 요청은 이 컴포넌트의 책임이 아니다 — 이 컴포넌트는
   * 노드 27818:7071 의 시각·입력 상태만 다룬다 (요청 범위, 원칙 2).
   *
   * FR-1.3(두 필드 모두 입력된 경우에만 활성화)에 따라 아이디·비밀번호 중 하나라도
   * 비어 있으면 버튼이 `disabled` 라 이 핸들러가 호출되지 않는다.
   */
  onLoginClick?: (id: string, password: string) => void;
}

/**
 * Figma `page/Login` (node 27818:7071).
 * 값 대조표와 판단 근거는 `LoginScreen.design.md` 에 있다.
 *
 * ## 새로 만든 시각 컴포넌트가 없다
 * Figma 트리의 인스턴스 7종이 `src/components` 의 기존 컴포넌트와 1:1 로 맞아
 * 전부 재사용했다 (원칙 2). 이 파일이 직접 그리는 것은 Figma 의 **레이아웃
 * 프레임 4개**(`Contents` 27818:7074 · `Fields` 27818:7076 · `Bottom` 27818:7079 ·
 * `CTA` 27818:7150)뿐이고, 그 프레임들의 시각 값은 패딩·간격뿐이다.
 *
 * ## 세로 배치는 전부 flex column 이다. 절대 좌표가 없다
 * Figma 의 y 좌표는 auto-layout 결과라서 옮기지 않았다. 프레임마다 선언된
 * 패딩·간격을 토큰 유틸리티로 그대로 옮기면 같은 좌표가 나온다.
 *
 * | Figma 노드 | 선언된 값 | 이 파일 |
 * |---|---|---|
 * | `Contents` 27818:7074 | padding-top 40 · left/right 20 | `pt-40 px-20` |
 * | `Fields` 27818:7076 | padding-top 64 · gap 40 | `pt-64 gap-40` |
 * | `Text Button` 27818:7080 | padding-y 20 · 가운데 정렬 | `py-20 justify-center` |
 * | `CTA` 27818:7150 | padding 8·20·20 · gap 8 | `pt-8 px-20 pb-20 gap-8` |
 *
 * `Contents` 의 Figma 높이 580 은 제약이 아니라 874 − (62+56+142+34) 의 나머지라서
 * 높이 토큰이 아니라 `flex-1` 로 옮겼다 — 화면 높이가 874 가 아닐 때도 하단 두 버튼이
 * 아래에 붙는다.
 *
 * ## 하단 두 버튼의 1:1 분할은 Figma 가 지정한 값이다
 * `get_design_context(27818:7079)` 가 두 Button 인스턴스(27818:7151 · 27818:7152)에
 * flex-grow 1 · flex-shrink 0 · flex-basis 0 을 방출한다. 추정이 아니다.
 * `Button` 은 Figma 의 hug 를 옮겨 `inline-flex` 라서, 늘리는 것은 이 호출부가
 * `flex-1` 로 지정한다.
 *
 * ## 폭·높이
 * 폭 402 는 `OSBarTopNavigation` · `Header` · `OSBarBottomNavigation` 세 컴포넌트가
 * 각각 `w-mobile-frame-width` 로 이미 고정한다. 이 루트도 같은 토큰을 써서 가운데
 * `Contents` · `Bottom` 이 같은 폭을 갖는다. 높이 874 에 대응하는 토큰은 없고, 기기
 * 화면 높이라 컴포넌트가 정할 값이 아니다. `App.tsx` 가 이미 쓰는 `min-h-dvh` 로
 * 옮겼다 — 뷰포트 상대 단위라 치수 리터럴이 아니다.
 *
 * ## 뒤로가기 · 아이디·비밀번호 찾기는 켜지 않았다
 * `Header` 는 `onSlotStartClick` 을 넘기지 않으면 뒤로가기 자리가 상호작용 없는
 * 아이콘으로 남는다(껌 자체 문서). `TextButton` 도 `onClick` 을 받을 수 있지만
 * 넘기지 않았다. 둘 다 Figma 에 이동 대상을 정하는 프로토타입 연결이 없고, 이번
 * 요청 범위에도 그 동작을 정하는 지시가 없다 — 지어내지 않았다 (원칙 1).
 * 요청 범위는 "포함"(시각적 존재)이지 동작 지정이 아니다.
 *
 * ## FR-1.3 — 두 필드가 모두 채워졌을 때만 로그인 버튼이 활성화된다
 * 아이디 · 비밀번호를 이 컴포넌트가 controlled 로 들고 있고, 로그인 `Button` 의
 * `isDisabled` 를 `id === '' || password === ''` 로 계산한다. Figma 는 버튼의
 * 활성/비활성 상태를 그리는 별도 variant 를 두지 않지만(`Button` 세트 자체의
 * `isDisabled` 축을 그대로 쓴다), 이 조건은 PRD FR-1.3 요구사항이고 참고 자료로
 * 명시 제공되었다.
 *
 * ## FR-1.1 · FR-1.2 는 이미 만족된다 — 추가 코드가 없다
 * · FR-1.1(아이디 필드에 영문/숫자/특수문자 허용): `<input type="text">` 는 기본으로
 *   모든 문자를 허용한다. 허용 범위를 좁히는 것이 요구사항 위반이라 제약을 추가하지
 *   않았다.
 * · FR-1.2(비밀번호 마스킹): `TextFieldPassword` 가 입력 모드에서 `type="password"`
 *   를 기본으로 걸고, 보기/숨기기 토글도 이미 갖고 있다(Wave 3 산출물, 원칙 2 재사용).
 *
 * ## FR-1.5(하단 도움말 메시지)는 아이디 필드에만 있다 — Figma 실측
 * `get_metadata` 기준 아이디 인스턴스(27818:7077)는 높이 115, 비밀번호
 * 인스턴스(27818:7078)는 높이 86이다. 차이는 아이디 쪽에만 있는
 * `TextFieldSlot/Bottom/Items` 단(`TextFieldTextSet`, 문구 "도움말 메세지")이다.
 * `get_screenshot` 에도 아이디 필드 아래에만 회색 도움말 문구가 보인다. 그래서
 * `supporting` 을 아이디 필드에만 넘겼다 — 비밀번호 필드에 같은 것을 추가하면 Figma
 * 에 없는 것을 지어내는 것이 된다 (원칙 1).
 *
 * ## 아이디 라벨의 `*` 가 꺼진 근거
 * `TextFieldText.design.md` 가 이미 정리한 사실이다 — 27818:7077 의 라벨 content 안에
 * 텍스트 노드가 하나뿐이라 필수 표시가 없다. 그래서 `required={false}` 를 넘겼다.
 * 비밀번호는 기본값 `true` 그대로 둔다 (27818:7078 은 `*` 가 있다).
 *
 * ## `<form>` 을 두지 않았다
 * 두 버튼은 `Button` 기본값인 `type="button"` 이다. `<form>` 으로 감싸면 Enter
 * 제출이 생기는데, 그것은 요청 범위 밖의 동작 추가다 (원칙 3).
 */
export function LoginScreen({ onSignupClick, onLoginClick }: LoginScreenProps) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const canSubmit = id !== '' && password !== '';

  return (
    <div className="bg-bg-secondary flex min-h-dvh w-mobile-frame-width flex-col">
      {/* 27818:7072 */}
      <OSBarTopNavigation />

      {/* 27818:7073 — 이 화면은 타이틀이 없다. `get_design_context` 가
          `hasTitle={false}` 로 방출한다. `title` 은 Header 의 필수 prop 이라 값을
          비워 넘긴다 — hasTitle=false 면 렌더되지 않는 자리다. */}
      <Header title="" hasTitle={false} />

      {/* Contents 27818:7074 */}
      <div className="flex flex-1 flex-col items-start px-20 pt-40">
        {/* 27818:7075 — size=xl (세트 기본값). description 없음. 두 줄 줄바꿈은
            Figma 텍스트 노드의 내용이라 컴포넌트 속성이 아니다 (TextSetTitle.tsx
            "넣지 않은 것" 절 참조). */}
        <TextSetTitle
          title={
            <>
              아이디와 비밀번호를
              <br />
              입력해 주세요
            </>
          }
        />

        {/* Fields 27818:7076 */}
        <div className="flex w-full flex-col gap-40 pt-64">
          {/* 27818:7077 */}
          <TextFieldText
            label="아이디"
            required={false}
            supporting="도움말 메세지"
            input={{
              id: 'login-id',
              name: 'username',
              value: id,
              placeholder: '아이디를 입력해 주세요',
              autoComplete: 'username',
              onChange: (event) => setId(event.target.value),
            }}
            onClear={() => setId('')}
          />

          {/* 27818:7078 — placeholder 를 넘기지 않는다. Figma 의 "● ● ● ● ● ●" 는
              값이 채워진 필드를 그린 샘플이지 안내 문구가 아니다. */}
          <TextFieldPassword
            label="비밀번호"
            input={{
              id: 'login-password',
              name: 'password',
              value: password,
              autoComplete: 'current-password',
              onChange: (event) => setPassword(event.target.value),
            }}
            onClear={() => setPassword('')}
          />
        </div>
      </div>

      {/* Bottom 27818:7079 */}
      <div className="flex w-full flex-col">
        {/* Text Button 27818:7080 */}
        <div className="flex w-full items-center justify-center py-20">
          {/* 27818:7081 — color 기본값 secondary (Figma 변수 text/secondary) */}
          <TextButton>아이디 · 비밀번호 찾기</TextButton>
        </div>

        {/* Bottom 27818:7149 → CTA 27818:7150 */}
        <div className="flex w-full gap-8 px-20 pt-8 pb-20">
          {/* 27818:7151 */}
          <Button variant="filled-secondary" className="flex-1" onClick={onSignupClick}>
            회원가입
          </Button>
          {/* 27818:7152 — FR-1.3: 두 필드가 모두 채워졌을 때만 활성화 */}
          <Button
            variant="filled-primary"
            className="flex-1"
            isDisabled={!canSubmit}
            onClick={() => onLoginClick?.(id, password)}
          >
            로그인
          </Button>
        </div>
      </div>

      {/* 27818:7084 */}
      <OSBarBottomNavigation />
    </div>
  );
}
