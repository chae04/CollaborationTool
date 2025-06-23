import Modal from 'react-modal';
import NotificationList from './NotificationList';

function NotificationModal({ isOpen, onRequestClose, notifications, onItemClick }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="알림 목록"
      style={{
        content: {
          width: "400px",
          height: "500px",
          top: "50px",
          right: "20px",
          left: "auto",
          padding: "20px",
          borderRadius: "10px"
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          zIndex: 2000
        }
      }}
    >
      <h3>🔔 알림</h3>
      <NotificationList
        notifications={notifications}
        onItemClick={handleNotificationClick}
      />
      <button onClick={onRequestClose}>닫기</button>
    </Modal>
  );
}

export default NotificationModal;
