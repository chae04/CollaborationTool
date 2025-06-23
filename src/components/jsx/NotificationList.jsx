import React from 'react';

function NotificationList({ notifications = [], onItemClick }) {
  if (!Array.isArray(notifications)) {
    console.warn("NotificationList 받은 데이터 배열 아님:", notifications);
    return <p>알림 데이터를 불러올 수 없습니다.</p>;
  }

  // 한국 시간으로 포맷 변환 함수
  const formatKoreanTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('ko-KR', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {notifications.map((n) => (
        <li
          key={n.id}
          onClick={() => onItemClick?.(n)}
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
          <small>{formatKoreanTime(n.created_at)}</small>
        </li>
      ))}
    </ul>
  );
}

export default NotificationList;
