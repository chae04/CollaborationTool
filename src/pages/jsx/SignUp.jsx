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
        <h2>회원가입</h2>
        <form>
            <input type="text" placeholder="아이디"/> 
            <button>중복확인</button> <br/>
            <input type="password" placeholder="비밀번호"/> <br/>
            <input type="password" placeholder="비밀번호 확인"/> <br/>
            <input type="text" placeholder="E-mail"/> 
            <button>본인확인</button> <br/>

            <button onClick={handleLoginClick}>회원가입</button> <br/>  
        </form>
    </div>
  );
}

export default SignUp;