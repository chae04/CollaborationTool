import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css'

function Home() {
    const navigate = useNavigate();

    const handleLoginClick = () => {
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