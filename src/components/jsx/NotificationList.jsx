import React from "react";

function NotificationList({ notifications = [], onItemClick }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {notifications.map((n) => (
        <li
          key={n.id}
          onClick={() => onItemClick(n.id)}
          style={{
            backgroundColor: n.is_read ? "#eee" : "#fff",
            padding: "10px",
            marginBottom: "5px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          <strong>[{n.type}]</strong> {n.message}
          <br />
          <small>{n.created_at}</small>
        </li>
      ))}
    </ul>
  );
}

export default NotificationList;
