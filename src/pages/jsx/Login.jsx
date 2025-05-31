import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';
import GoogleAuthLogin from '../../components/jsx/GoogleAuthLogin.jsx';

function Login() {
  const navigate = useNavigate();
  const [apiMessage, setApiMessage] = useState('');

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/test`)
      .then(res => res.json())
      .then(data => console.log("✅ 서버 응답:", data))
      .catch(err => console.error("❌ 연결 실패:", err));
  }, []);

  const handleSignUpClick = () => {
    navigate('/signup')
  }

  const handleLoginClick = async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('userId').value;
    const pwInput = document.getElementById('userPw').value;

    const loginData = {
      email: emailInput,
      password: pwInput
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('로그인 성공: ', data);
        setApiMessage('로그인 성공');
        navigate('/Home');
      }
      else {
        console.log('로그인 실패: ', data);
        setApiMessage('로그인 실패');
      }
    }
    catch (err) {
      console.error('에러: ', err);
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

        <button id='loginBtn' onClick={handleLoginClick}>로그인</button> <br />
        <hr />
        <GoogleAuthLogin />
        <button id='login-signUpBtn' onClick={handleSignUpClick}>회원가입</button>

      </form>

    </div>
  );
}

export default Login;