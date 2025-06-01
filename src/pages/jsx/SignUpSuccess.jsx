import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SignUpSuccess() {
    const navigate = useNavigate();

    const moveLoginPage = () => {
        navigate('/signup')
    }

    return (
        <>
            <h3>회원가입이 완료되었습니다.</h3>
            <button onClick={moveLoginPage}>로그인페이지로 이동</button>
        </>
    )
}

export default SignUpSuccess;