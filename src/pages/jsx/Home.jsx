import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
// import Profile from '../components/ProfileModal';
import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div id='layoutContainer'>
      {/* 상단바 */}
      <div id='topBar'> <TopBar /> </div>

      {/* 본문 전체 */}
      <div id='bodyArea'>
        <SideBar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen}/>

        {/* 메인 영역 */}
        <div id='mainArea'>
          {/* main의 header */}
          <div id='mainHeader' className={isSidebarOpen ? 'mainShifted' : ''}>          
            <p>프로젝트</p>
          </div>
          {/* main의 Body */}
          <div id='mainBody' className={isSidebarOpen ? 'mainShifted' : ''}>
            <p>이슈</p>
          </div>
        </div>
        
      </div>
    
    </div>
  )
}

export default Home;