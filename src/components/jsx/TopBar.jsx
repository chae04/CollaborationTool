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

    useEffect(() => {
        if (isNotificationOpen) {
            const storedUserInfo = localStorage.getItem('user_info');
            const email = storedUserInfo ? JSON.parse(storedUserInfo).email : null;

            if (!email) return;

            fetch(`${process.env.REACT_APP_API_URL}/api/notifications?user_email=${email}`)
                .then(res => res.json())
                .then(data => setNotifications(data))
                .catch(err => console.error('알림 가져오기 실패:', err));
        }
    }, [isNotificationOpen]);

    // isProfileOpen 상태가 변경될 때마다 useEffect 실행
    useEffect(() => {
        if (isProfileOpen) { // 모달이 열릴 때만 정보를 불러오도록
            const storedUserInfo = localStorage.getItem('user_info');
            if (storedUserInfo) {
                try {
                    setUserInfo(JSON.parse(storedUserInfo));
                } catch (e) {
                    console.error('사용자 정보 파싱 오류:', e);
                    setUserInfo(null);
                }
            } else {
                console.warn('로컬 스토리지에 사용자 정보가 없습니다.');
                setUserInfo(null);
            }
        }
    }, [isProfileOpen]);

    const openProfile = () => {
        setIsProfileOpen(true);
    }

    const openNotification = () => {
        setIsNotificationOpen(true);
    }

    return (
        <div id='topBar'>
            <img id='sideBarBtn' src={sideBarImg} alt='사이드바' onClick={() => setIsSidebarOpen(!isSidebarOpen)} />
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
    )
}

export default TopBar;