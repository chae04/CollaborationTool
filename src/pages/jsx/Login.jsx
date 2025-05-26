import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';

function Login() {
  const navigate = useNavigate();
  const [apiMessage, setApiMessage] = useState('');  // 🔔 응답 메시지 상태



  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/test`)
      .then(res => res.json())
      .then(data => console.log("✅ 서버 응답:", data))
      .catch(err => console.error("❌ 연결 실패:", err));
  }, []);



  const handleSignUpClick = () => {
    navigate('/signup')
  }

  const handleLoginClick = () => {

    // 조건쓰기 - 아이디랑 비번 맞는지 확인한 다음 이동
    navigate('/Home');
  };

  return (
    <div id="loginBox">
      <h2>로그인</h2>
      <form id="loginForm">
        <label htmlFor="userId">아이디</label>
        <input id="userId" type="text" placeholder="아이디 입력" />
        <label htmlFor="userPw">비밀번호</label>
        <input id="userPw" type="password" placeholder="비밀번호 입력" />

        <button id='loginBtn' onClick={handleLoginClick}>로그인</button> <br />
        <hr />
        <button id='socialBtn'>Google 로그인</button> <br />
        <button id='login-signUpBtn' onClick={handleSignUpClick}>회원가입</button>

      </form>
      {/* ✅ 응답 메시지 출력 위치 – form 바깥쪽에 추가 */}
      {apiMessage && (
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#555', textAlign: 'center' }}>
          🔔      {apiMessage}
        </p>
      )}
    </div>
  );
}

export default Login;