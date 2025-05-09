import React from "react";
import Modal from 'react-modal';
import '../css/NotificationModal.css';

function Notification({IsNotificationOpen, onRequestClose}) {
    

    return (
        <Modal
            isOpen={IsNotificationOpen}
            onRequestClose={onRequestClose}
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
            <h3>알림창</h3>
            <button onClick={onRequestClose}>닫기</button>
        </Modal>
    )
}

export default Notification;