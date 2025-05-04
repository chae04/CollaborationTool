import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
// import Profile from '../components/ProfileModal';
import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 사이드바 열렸는지 확인
  const [selectedProject, setSelectedProject] = useState(null);  // 선택된 프로젝트 저장

  // 선택된 프로젝트의 상세내용 출력
  const projectDetail = (name) => {
    setSelectedProject(name);
  }

  return (
    <div id='layoutContainer'>
      {/* 상단바 */}
      <div id='topBar'> <TopBar /> </div>

      {/* 본문 전체 */}
      <div id='bodyArea'>
        <SideBar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onProjectSelect={projectDetail}/>

        {/* 메인 영역 */}
        <div id='mainArea'>
          {/* main의 header */}
          <div id='mainHeader' className={isSidebarOpen ? 'mainShifted' : ''}>          
            <p>프로젝트</p>
            {selectedProject ? (
              <div>
                <h2>{selectedProject}</h2>
                <button>보드</button>
                <button>백로그</button>
                <button>목록</button>

              </div>
            ) : (
              <h2>프로젝트를 선택해주세요.</h2>
            )}
          </div>
          {/* main의 Body */}
          <div id='mainBody' className={isSidebarOpen ? 'mainShifted' : ''}>
            {selectedProject ? (
              <div>
                {/* 여기에 프로젝트 상세 내역 출력할 예정 */}
                

              </div>
            ) : null}
          </div>
        </div>
        
      </div>
    
    </div>
  )
}

export default Home;