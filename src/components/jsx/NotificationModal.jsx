import React from "react";
import Modal from "react-modal";
import "../css/NotificationModal.css";
import NotificationList from "./NotificationList";
import '../css/NotificationModal.css';

function NotificationModal({ isOpen, onRequestClose, notifications, onItemClick }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={{
        content: {
          width: "400px",
          height: "400px",
          right: "80px",
          top: "40px",
          left: "auto",
          borderRadius: "10px",
          padding: "20px",
          display: "flex",
          flexDirection: "column"
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2000
        }
      }}
    >
      
      <div className="notification-modal-content">
        <div id="notificationHeader">
        <h3 id="notifications">🔔 알림 목록</h3>
          <button id="notificationCloseBtn" onClick={onRequestClose}>닫기</button>
        </div>
      </div>

      <div className="notification-list">
        {notifications.length === 0 ? (
          <p style={{ marginTop: "20px", color: "#777", textAlign: "center" }}>
            알림이 없습니다.
          </p>
        ) : (
          <NotificationList notifications={notifications} onItemClick={onItemClick} />
        )}  
      </div>

    </Modal>
  );
}

export default NotificationModal;
