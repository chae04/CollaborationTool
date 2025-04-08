import React, { useState } from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import menuImg from '../img/menu.png';
import './Home.css';

function Home() {
    const navigate = useNavigate();

    const handleSignInClick = () => {
      navigate('/login');
    };

  return (
    <div>
      <div id='topBar'>
        <Menu />
        <Profile imageSrc='https://lrl.kr/dCLuU' name='박재원' email='jaewon@example.com'/>
      </div>

      <div id='main'>
        <button id='signInBtn' onClick={handleSignInClick}>Sign in</button>
      </div>
    </div>
  )
}

function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <img id='menu' src={menuImg} alt='메뉴' onClick={() => setIsOpen(true)} />

      <Modal 
        isOpen={isOpen} 
        onRequestClose={() => setIsOpen(false)} 
        contentLabel='메뉴'
        style={{
          content: {
            width: '20%',
            height: '80%'
          },
          overlay: {
            zIndex: 2000
          }
        }}>
        <p>여긴 뭐가 들어가는건지 모르겠지만 만들어둠</p>
        <button onClick={() => setIsOpen(false)}>닫기</button>

      </Modal>
    </div>
  )
}

function Profile({ imageSrc, name, email }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <img id='profile' src={imageSrc} alt='프로필' onClick={() => setIsOpen(true)} />

      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        contentLabel='사용자 정보'
        style={{
          content: {
            width: '20%',
            height: '30%',
            left: '75%'
          },
          overlay: {
            zIndex: 2000
          }
        }}
      >
        <h2>사용자 정보</h2>
        <p>이름: {name}</p>
        <p>이메일: {email}</p>
        <button onClick={() => setIsOpen(false)}>닫기</button>
      </Modal>
    </div>
  );
}

export default Home;