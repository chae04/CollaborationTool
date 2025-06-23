import React, { useState, useEffect } from 'react';
import '../css/TopBar.css';
import Profile from './ProfileModal';
import NotificationModal from './NotificationModal.jsx';
import sideBarImg from '../../img/sideBar.png';
import BellImg from '../../img/bell.png';
import ProfileImg from '../../img/Profile.png';

function TopBar({ isSidebarOpen, setIsSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // 사용자 정보 가져오기
  const fetchUserInfo = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/me/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) throw new Error('유저 정보 가져오기 실패');
      const data = await res.json();
      setUserInfo(data);
    } catch (err) {
      console.error('사용자 정보 에러:', err);
      setUserInfo(null);
    }
  };

  // 프로필 열릴 때 유저 정보 불러오기
  useEffect(() => {
    if (isProfileOpen) {
      fetchUserInfo();
    }
  }, [isProfileOpen]);

  // 알림 목록 가져오기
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

        if (Array.isArray(data)) {
          setNotifications(data);
        } else {
          console.warn("알림 응답이 배열이 아님:", data);
          setNotifications([]);
        }
      } catch (err) {
        console.error('알림 API 오류:', err);
        setNotifications([]);
      }
    };

    fetchNotifications();
  }, [isNotificationOpen]);

  const openProfile = () => {
    setIsProfileOpen(true);
  };

  const openNotification = () => {
    setIsNotificationOpen(true);
  };

  return (
    <div id='topBar'>
      <img
        id='sideBarBtn'
        src={sideBarImg}
        alt='사이드바'
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <img src={BellImg} alt='알림이미지' id='bellImg' onClick={openNotification} />
      <img src={ProfileImg} alt='프로필이미지' id='profileImg' onClick={openProfile} />

      <NotificationModal
        isOpen={isNotificationOpen}
        onRequestClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
      />

      <Profile
        name={userInfo ? userInfo.name : ''}
        email={userInfo ? userInfo.email : ''}
        lastLogin={userInfo ? userInfo.lastLogin : ''}
        isOpen={isProfileOpen}
        onRequestClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
}

export default TopBar;
