import React, {use, useState} from 'react';
import '../css/TopBar.css';
import Profile from './ProfileModal';
import Notification from './NotificationModal';
import sideBarImg from '../../img/sideBar.png';
import BellImg from '../../img/bell.png';
import ProfileImg from '../../img/Profile.png';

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
    
    return (
        <div id='topBar'>
            <img id='sideBarBtn' src={sideBarImg} alt='사이드바' onClick={() => setIsSidebarOpen(!isSidebarOpen)} />
            <img src={BellImg} id='bellImg' onClick={openNotification}/>
            <img src={ProfileImg} id='profileImg' onClick={openProfile}/>

            <Notification
                IsNotificationOpen={IsNotificationOpen}
                onRequestClose={() => setIsNotificationOpen(false)}
            />

            <Profile 
                name={'박재원'}
                email={'jaewon@example.com'}
                IsProfileOpen={IsProfileOpen}
                onRequestClose={() => setIsProfileOpen(false)}
            />
        </div>
    )
}

export default TopBar;