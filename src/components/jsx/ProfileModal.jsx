import React from 'react';
import Modal from 'react-modal';
import '../css/ProfileModal.css';

function ProfileModal({ isOpen, onRequestClose, userInfo }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel='사용자 정보'
      style={{
        content: {
          width: "400px",
          height: "200px",
          right: "30px",
          top: "40px",
          left: "auto",
          borderRadius: "10px",
          padding: "20px",          
          display: "flex",
          flexDirection: "column", 
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2000
        }
      }}
    >
      <h2 >사용자 정보</h2>
      <p id="profile-email">이메일: {userInfo?.email || userInfo?.user_id || '없음'}</p>
      <button id="profile-close" onClick={onRequestClose}>닫기</button>
    </Modal>
  );
}

export default ProfileModal;
