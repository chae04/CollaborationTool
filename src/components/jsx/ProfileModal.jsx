import React from 'react';
import Modal from 'react-modal';
import '../css/ProfileModal.css';
import { useUser } from './UserContext.jsx';

function ProfileModal({ isOpen, onRequestClose }) {
  const { userInfo } = useUser();

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel='사용자 정보'
      style={{
        content: {
          width: "400px",
          height: "300px",
          right: "30px",
          top: "40px",
          left: "auto",
          borderRadius: "10px",
          padding: "20px"
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2000
        }
      }}

    >
      <h2>사용자 정보</h2>
      <p>이름: {userInfo?.name || '없음'}</p>
      <p>이메일: {userInfo?.email || '없음'}</p>
      <button onClick={onRequestClose}>닫기</button>
    </Modal>
  );
}

export default ProfileModal;
