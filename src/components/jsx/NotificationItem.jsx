import React from "react";

function NotificationItem({ notification, onClick }) {
  return (
    <div className={`notification-item ${notification.is_read ? "read" : "unread"}`} onClick={() => onClick(notification.id)}>
      <div className="notification-type">{notification.type}</div>
      <div className="notification-message">{notification.message}</div>
      <div className="notification-date">{notification.created_at}</div>
    </div>
  );
}

export default NotificationItem;