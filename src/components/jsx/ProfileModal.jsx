import React, { useState } from 'react';
import Modal from 'react-modal';
import '../css/ProfileModal.css';

function Profile({name, email, IsProfileOpen, onRequestClose}) {
  
  return (
    <div>
      {/* <img id='profile' src={imageSrc} alt='프로필' onClick={() => setIsOpen(true)} /> */}

      <Modal
        isOpen={IsProfileOpen}
        onRequestClose={onRequestClose}
        contentLabel='사용자 정보'
        style={{
          content: {
            width: '20%',
            height: '30%',
            left: '78%'
          },
          overlay: {
            zIndex: 2000
          }
        }}
      >
        <h2 id='profile-modalTitle'>사용자 정보</h2>
        <p id='profile-name'>이름: {name}</p>
        <p id='profile-email'>이메일: {email}</p>
        <button onClick={onRequestClose}>닫기</button>
      </Modal>
    </div>
  );
  }

  export default Profile;