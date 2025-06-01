import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SignUp.css';

function SignUp() {
  const navigate = useNavigate();
  const [apiMessage, setApiMessage] = useState('');

  const handleSignUpClick = async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('email').value;
    const pwInput = document.getElementById('pw').value;

    const signUpData = {
      email: emailInput,
      password: pwInput
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signUpData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('회원가입 성공: ', data);
        setApiMessage('회원가입 성공');
        navigate('/signupsuccess');
      }
      else {
        console.log('회원가입 실패: ', data);
        setApiMessage('회원가입 실패');
      }
    }
    catch (err) {
      console.error('에러: ', err);
      setApiMessage('서버 오류로 회원가입 실패');
    }
  };

  return (
    <div id="signUpBox">
      <h2>회원가입</h2>
      <form id="signUpForm">
        <label htmlFor="email">이메일</label>
        <input id="email" type="text" placeholder="이메일 입력" />
        <button id="checkEmailBtn" type='button'>본인확인</button> <br />
        <label htmlFor="pw">비밀번호</label>
        <input id="pw" type="password" placeholder="비밀번호 입력(특수문자 포함 8자 이상)" />
        <label htmlFor="checkPw">비밀번호 확인</label>
        <input id="checkPw" type="password" placeholder="비밀번호 재입력" />
        <hr />
        <button id="signUpBtn" onClick={handleSignUpClick}>회원가입</button> <br />
      </form>
    </div>
  );
}

export default SignUp;