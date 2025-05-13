import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SignUp.css';

function SignUp() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
        navigate('/');
  };

  return (
    <div id="signUpBox">
        <h2>회원가입</h2> <br/>
        <form id='signUpForm'>
            <label for="checkEmail">이메일</label>
            <input id="checkEmail" type="text" placeholder="이메일 입력"/>
            <button id="checkOwnBtn">본인확인</button> <br/>
            <label for="makePw">비밀번호</label>
            <input id="makePw" type="password" placeholder="비밀번호 입력(특수문자 포함 8자 이상)"/> <br/>
            <label for="checkPw">비밀번호 확인</label>
            <input id="checkPw" type="password" placeholder="비밀번호 재입력"/> <br/>
            <hr/>
            <button id="signUpBtn" onClick={handleLoginClick}>회원가입</button> <br/>  
        </form>
    </div>
  );
}

export default SignUp;