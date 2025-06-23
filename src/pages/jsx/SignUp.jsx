import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SignUp.css';

function SignUp() {
  const navigate = useNavigate();
  const [apiMessage, setApiMessage] = useState('');
  const [password, setPassword] = useState('');
  const [checkPassword, setCheckPassword] = useState('');
  const [pwMatchMessage, setPwMatchMessage] = useState('비밀번호 불일치');

  // 이메일 인증 버튼 클릭
  const handleCheckNum = async () => {
    const email = document.getElementById('email').value;
    const authNum = document.getElementById('emailCheck').value;

    if (!email || !authNum) {
      alert('이메일과 인증번호를 모두 입력하세요.');
      return;
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/emailcheck/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, authNum }),
      });

      const data = await res.json();

      if (res.ok && data.valid) {
        alert('인증 성공!');
        // 인증 완료 표시하거나 다음 단계 진행
      } else {
        alert('인증번호가 틀렸어요.');
      }
    } catch (error) {
      console.error(error);
      alert('서버 오류로 인증 실패');
    }
  };

  // 회원가입 버튼 클릭
  const handleSignUpClick = async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('email').value;
    const pwInput = document.getElementById('pw').value;
    const nameInput = document.getElementById('name').value;
    const pwCheckInput = document.getElementById('checkPw').value;

    if (pwInput !== pwCheckInput) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    const signUpData = {
      email: emailInput,
      password: pwInput,
      name: nameInput,
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/signup/`, {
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
      } else {
        console.log('회원가입 실패: ', data);
        setApiMessage(data.error || '회원가입 실패');
        alert(data.error || '회원가입 실패');
      }
    } catch (err) {
      console.error('에러: ', err);
      setApiMessage('서버 오류로 회원가입 실패');
      alert('서버 오류로 회원가입 실패');
    }
  };

  const handleRequestOTP = async () => {
    const email = document.getElementById('email').value.trim();

    if (!email) {
      alert('이메일을 입력하세요.');
      return;
    }

    try {
      // 이메일 중복 확인
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/emailcheck?email=${encodeURIComponent(email)}`);
      const data = await res.json();

      if (data.isDuplicate) {
        alert('이미 가입된 이메일입니다.');
        return;
      }

      // OTP 요청
      const otpRes = await fetch(`${process.env.REACT_APP_API_URL}/api/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (otpRes.ok) {
        alert('인증번호가 이메일로 전송되었습니다!');
      } else {
        const errData = await otpRes.json();
        alert(errData.error || '인증번호 전송 실패');
      }
    } catch (err) {
      console.error(err);
      alert('서버 오류 발생');
    }
  };


  return (
    <div id="signUpBox">
      <h2 id='titleSignUp'>회원가입</h2>
      <form id="signUpForm">
        <label htmlFor="email">이메일</label>
        <div className="InputContainer">
          <input id="email" type="text" placeholder="이메일 입력" />
          <button id="checkEmailBtn" type="button" onClick={handleRequestOTP}>인증번호 요청</button> <br />
        </div>

        <label htmlFor="emailCheck">이메일 본인 확인</label>
        <div className='InputContainer'>
          <input id='emailCheck' type='text' maxLength={4} placeholder='6자리 숫자 입력'
            onInput={e => {
              e.target.value = e.target.value.replace(/[^0-9]/g, ''); // 숫자만
            }} />
          <button id='checkNumBtn' type='button' onClick={handleCheckNum}>확인</button>
        </div>


        <label htmlFor="pw">비밀번호</label>
        <input
          id="pw"
          type="password"
          placeholder="비밀번호 입력"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            const checkVal = document.getElementById('checkPw').value;
            setPwMatchMessage(e.target.value && checkVal && e.target.value === checkVal ? '비밀번호 일치' : '비밀번호 불일치');
          }}
        />

        <div className="inline">
          <label id='pwLabel' htmlFor="pw">비밀번호 확인</label>
          <p className={pwMatchMessage === '비밀번호 일치' ? 'match' : 'not-match'}>
            {pwMatchMessage}
          </p>
        </div>
        <input
          id="checkPw"
          type="password"
          placeholder="비밀번호 재입력"
          value={checkPassword}
          onChange={(e) => {
            setCheckPassword(e.target.value);
            setPwMatchMessage(password && e.target.value && password === e.target.value ? '비밀번호 일치' : '비밀번호 불일치');
          }}
        />


        <label htmlFor="name">이름</label>
        <input id="name" type="text" placeholder="이름 입력" />

        <hr />
        <button id="signUpBtn" onClick={handleSignUpClick}>회원가입</button> <br />
        <button id="back" onClick={() => navigate('/')}>돌아가기</button> <br />
      </form>

      {apiMessage && <p>{apiMessage}</p>}
    </div>
  );
}

export default SignUp;