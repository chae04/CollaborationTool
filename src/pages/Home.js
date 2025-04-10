import React from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../components/SideBar';
import Profile from '../components/ProfileModal';
import './Home.css';

function Home() {
    const navigate = useNavigate();

    const handleSignInClick = () => {
      navigate('/login');
    };

  return (
    <div>
      <div id='topBar'>
        <SideBar />
        <button id='signInBtn' onClick={handleSignInClick}>Sign in</button>
        <Profile imageSrc='https://lrl.kr/dCLuU' name='박재원' email='jaewon@example.com'/>
      </div>

      <div id='main'>

      </div>
    </div>
  )
}

export default Home;