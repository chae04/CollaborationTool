import React from 'react';
import Modal from 'react-modal';
import "../css/MembersModal.css";

function MemberModal({ isOpen, onRequestClose, members }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="프로젝트 멤버"
      style={{
        content: {
          width: "400px",
          height: "350px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "30px",
          borderRadius: "10px",      
          display: "flex",
          flexDirection: "column", 
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2000,
        },
      }}
    >
      <h2 id="members">프로젝트 멤버</h2>
      <ul>
        {members.map((member, index) => (
          <li key={index}>
            {member.name} ({member.email}) - {member.role}
          </li>
        ))}
      </ul>
      <button id="members-close" onClick={onRequestClose}>닫기</button>
    </Modal>
  );
}

export default MemberModal;
