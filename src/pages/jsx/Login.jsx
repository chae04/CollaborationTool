import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';

function Login() {
  const navigate = useNavigate();

  const handleSignUpClick = () => {
    navigate('/signup')
  }

  const handleLoginClick = () => {

    // 조건쓰기 - 아이디랑 비번 맞는지 확인한 다음 이동
    navigate('/Home');
  };

  return (
    <div id="loginBox">
      <h2>로그인</h2> <br/>
      <form>
        <label for="userId">아이디</label>
        <input id="userId" type="text" placeholder="아이디 입력"/> <br/>
        <label for="userPw">비밀번호</label>
        <input id="userPw" type="password" placeholder="비밀번호 입력"/> <br/>

        <button id='loginBtn' onClick={handleLoginClick}>로그인</button> <br/>
        <hr />
        <button id='socialBtn'>Google 로그인</button> <br/>
        <button id='signUpBtn' onClick={handleSignUpClick}>회원가입</button>
  
      </form>
    </div>
  );
}

export default Login;