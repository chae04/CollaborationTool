import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';
import GoogleAuthLogin from '../../components/jsx/GoogleAuthLogin.jsx';

function Login() {
  const navigate = useNavigate();
  const [apiMessage, setApiMessage] = useState('');

  // 서버 연결 테스트 (선택적)
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/test`)
      .then(res => res.json())
      .then(data => console.log("서버 응답:", data))
      .catch(err => console.error("연결 실패:", err));
  }, []);

  // 회원가입 버튼 클릭 시
  const handleSignUpClick = () => {
    navigate('/signup');
  };

  // 로그인 요청
  const handleLoginClick = async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('userId').value.trim();
    const pwInput = document.getElementById('userPw').value.trim();

    if (!emailInput || !pwInput) {
      setApiMessage('이메일과 비밀번호를 모두 입력해주세요.');
      return;
    }

    const loginData = {
      email: emailInput,
      password: pwInput,
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      console.log('응답 상태 코드:', response.status);

      let data = null;
      try {
        data = await response.json();
      } catch (jsonErr) {
        console.error('JSON 파싱 오류:', jsonErr);
        setApiMessage('서버 응답 형식이 잘못되었습니다.');
        return;
      }

      if (response.ok) {
        console.log('로그인 성공:', data);
        setApiMessage('로그인 성공');

        // 토큰 저장
        localStorage.setItem('token', data.token);

        // 로그인 한 사용자 정보 저장해두기
        localStorage.setItem('user_info', JSON.stringify(data.user));

        // 홈 페이지 이동
        navigate('/Home');
      } else {
        console.warn('로그인 실패:', data);
        setApiMessage(data?.error || '로그인 실패');
      }

    } catch (err) {
      console.error('서버 통신 오류:', err);
      setApiMessage('서버 오류로 로그인 실패');
    }
  };

  return (
    <div id="loginBox">
      <h2>로그인</h2>
      <form id="loginForm">
        <label htmlFor="userId">아이디</label>
        <input id="userId" type="text" placeholder="아이디 입력" />
        <label htmlFor="userPw">비밀번호</label>
        <input id="userPw" type="password" placeholder="비밀번호 입력" />

        <button id="loginBtn" onClick={handleLoginClick}>로그인</button>
        <hr />
        <GoogleAuthLogin />
        <button id="login-signUpBtn" onClick={handleSignUpClick}>회원가입</button>
      </form>

      {/* 에러 및 성공 메시지 */}
      {apiMessage && <p style={{ color: 'red', marginTop: '10px' }}>{apiMessage}</p>}
    </div>
  );
}

export default Login;
