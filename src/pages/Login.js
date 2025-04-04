import React, { useState } from 'react';
import './Login.css'

function Login() {
    const [isClicked, setIsClicked] = useState(false); // 이 부분이 Login 함수 안에 있어야 함!
  
    const handleLoginClick = () => {
      setIsClicked(true);
    };
  
    return (
      <div id="loginBox">
        <h2>로그인</h2>
        <form>
            <input type="text" placeholder="아이디"/> <br/>
            <input type="password" placeholder="비밀번호"/> <br/>

            <button>로그인</button> <br/>
            <button>Google로 로그인</button> <br/>
            <button>회원가입</button>
    
        </form>
      </div>
    );
  }

  export default Login;