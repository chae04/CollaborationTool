import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../components/SideBar';
import Profile from '../components/ProfileModal';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSignInClick = () => {
    navigate('/login');
  };

  return (
    <div id='homeContainer'>
      <div id='topBar'>
        <button id='signInBtn' onClick={handleSignInClick}>Sign in</button>
        <Profile imageSrc='https://lrl.kr/dCLuU' name='박재원' email='jaewon@example.com'/>
      </div>

      <div id='content'>
        <SideBar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen}/>
        <div id='main' className={isSidebarOpen ? 'mainShifted' : ''}>          
          <p>메인부분</p>
        </div>
      </div>
     
    </div>
  )
}

export default Home;