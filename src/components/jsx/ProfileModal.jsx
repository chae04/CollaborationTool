import React from 'react';
import Modal from 'react-modal';
import '../css/ProfileModal.css';

function ProfileModal({ name, email, isOpen, onRequestClose }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel='사용자 정보'
      style={{
        content: {
          width: '20%', height: '30%', top: '20%', right: '5%', transform: 'translateY(-20%)'
        },
        overlay: { zIndex: 2000 }
      }}
    >
      <h2>사용자 정보</h2>
      <p>이름: {name}</p>
      <p>이메일: {email}</p>
      <button onClick={onRequestClose}>닫기</button>
    </Modal>
  );
}

export default ProfileModal;
