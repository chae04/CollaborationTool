import React, {use, useState} from 'react';
import React, { useState } from 'react';
import '../css/TopBar.css';
import NotificationModal from './NotificationModal';
import ProfileModal from './ProfileModal';
import sideBarImg from '../../img/sideBar.png';
import bellImg from '../../img/bell.png';
import profileImg from '../../img/Profile.png';

function TopBar({ isSidebarOpen, setIsSidebarOpen }) {
    const [IsProfileOpen, setIsProfileOpen] = useState(false);
    const [IsNotificationOpen, setIsNotificationOpen] = useState(false);
    const [userInfo, setUserInfo] = useState('');

    

    const openProfile = (e) => {
        setIsProfileOpen(true);
    }

    const openNotification = (e) => {
        setIsNotificationOpen(true);
    }
    
function TopBar({ isSidebarOpen, setIsSidebarOpen, userInfo }) {
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    userInfo={userInfo}    
    return (
        <div id='topBar'>
        <img
            id='sideBarBtn'
            src={sideBarImg}
            alt='사이드바'
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        <img
            id='bellImg'
            src={bellImg}
            alt='알림'
            onClick={() => setIsNotificationOpen(true)}
        />
        <img
            id='profileImg'
            src={profileImg}
            alt='프로필'
            onClick={() => setIsProfileOpen(true)}
        />

        <NotificationModal
            isOpen={isNotificationOpen}
            onRequestClose={() => setIsNotificationOpen(false)}
        />

        {userInfo && (
            <ProfileModal
            name={userInfo.name}
            email={userInfo.email}
            isOpen={isProfileOpen}
            onRequestClose={() => setIsProfileOpen(false)}
            />
        )}
        </div>
    );
}

export default TopBar;