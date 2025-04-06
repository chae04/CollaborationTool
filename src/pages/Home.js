import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css'

function Home() {
    const navigate = useNavigate();

    const handleLoginClick = () => {
        // 조건쓰기 - 아이디랑 비번 맞는지 확인한 다음 이동
        navigate('/login');
    };
  return (
    <div>
        <h1>홈 화면입니다.</h1>
        <button onClick={handleLoginClick}>Sign in</button>
    </div>
  )
}

export default Home;