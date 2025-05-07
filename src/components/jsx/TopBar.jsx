import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/TopBar.css';
import Profile from './ProfileModal';


function TopBar() {
    return (
        <div id='topBar'>
            {/* <button id='signInBtn' onClick={handleSignInClick}>Sign in</button> */}
            <Profile imageSrc='https://lrl.kr/dCLuU' name='박재원' email='jaewon@example.com'/>
        </div>
    )
}

export default TopBar;