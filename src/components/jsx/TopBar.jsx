import React, { useState, useEffect } from 'react';
import '../css/TopBar.css';
import ProfileModal from './ProfileModal';
import NotificationModal from './NotificationModal.jsx';
import sideBarImg from '../../img/sideBar.png';
import BellImg from '../../img/bell.png';
import ProfileImg from '../../img/Profile.png';
import { useNavigate } from 'react-router-dom';

function TopBar({ isSidebarOpen, setIsSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();


  // JWT 토큰 디코딩
  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("JWT 파싱 오류:", e);
      return null;
    }
  };

  // 프로필 열릴 때 사용자 정보 파싱
  useEffect(() => {
    if (!isProfileOpen) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setUserInfo(null);
      return;
    }

    const decoded = parseJwt(token);
    if (decoded) {
      setUserInfo({
        name: decoded.name || '',
        email: decoded.user_id || '',
        lastLogin: decoded.last_login || '',
      });
    } else {
      setUserInfo(null);
    }
  }, [isProfileOpen]);

  // 알림 목록 불러오기
  useEffect(() => {
    if (!isNotificationOpen) return;

    const fetchNotifications = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/api/notifications/`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error('알림 불러오기 실패');

        const data = await res.json();
        setNotifications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('알림 API 오류:', err);
        setNotifications([]);
      }
    };

    fetchNotifications();
  }, [isNotificationOpen]);

  // 알림 클릭
  const handleNotificationClick = async (notificationId) => {
    try {
      // console.log('notificationId: ', notificationId.id);
      await fetch(`${process.env.REACT_APP_API_URL}/api/notifications/${notificationId.id}/read/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      // 클릭 후 알림 다시 불러오기 (읽음 표시 반영)
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/notifications/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const updated = await res.json();
        setNotifications(Array.isArray(updated) ? updated : []);
      }

    } catch (err) {
      console.error("알림 읽음 처리 실패:", err);
      alert("알림 처리 중 오류가 발생했어 😢");
    }
  };

  return (
    <div id='topBar'>
      <img
        id='sideBarBtn'
        src={sideBarImg}
        alt='사이드바'
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <img src={BellImg} alt='알림' id='bellImg' onClick={() => setIsNotificationOpen(true)} />
      <img src={ProfileImg} alt='프로필' id='profileImg' onClick={() => setIsProfileOpen(true)} />

      <NotificationModal
        isOpen={isNotificationOpen}
        onRequestClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onItemClick={handleNotificationClick}
      />


      <ProfileModal
        isOpen={isProfileOpen}
        onRequestClose={() => setIsProfileOpen(false)}
        userInfo={userInfo}
      />
    </div>
  );
}

export default TopBar;
