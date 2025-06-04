import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';
import Board from '../../components/jsx/Board';

import manageProjecImg from '../../img/manageProject.png';
import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 사이드바 열렸는지 확인
  const [selectedProject, setSelectedProject] = useState(null);  // 선택된 프로젝트 저장
  const [projectData, setProjectData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('board');  // 보드, 백로그, 목록 선택

  //서버 테스트용
useEffect(() => {
 HEAD
  console.log("API 주소:", process.env.REACT_APP_API_URL);

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/projects`);
      if (!response.ok) throw new Error('서버 응답 실패');

      const data = await response.json();
      setProjectData(data);

      // 기본 선택 프로젝트 지정 (가장 첫 번째 걸로)
      if (data.length > 0) {
        setSelectedProject(data[0].name);  // 혹은 id 등 원하는 값
        console.log(data);
      }

    } catch (error) {
      console.error('프로젝트 불러오기 실패:', error);
    }
  };

  fetchProjects();

  console.log("API 주소:", process.env.REACT_APP_API_URL);
dfa9d11 (회원가입 및 로그인)
}, []);


  // 선택된 프로젝트의 상세내용 출력
  const projectDetail = (name) => {
    console.log("선택된 프로젝트:", name); //test용 삭제할거
    setSelectedProject(name);
  }

  // selectedTab의 값에 따라 다른 정보를 보여줌
  const renderMainContent = () => {
    if (!selectedProject) { return; }    // 프로젝트가 선택되지 않았을 때

    switch (selectedTab) {
      case 'board': return <Board />
      case 'backLog': return <h2>백로그 선택됨</h2>
      case 'list': return <h2>리스트 선택됨</h2>
      default: return <div>선택된 탭이 없습니다.</div>
    }
  }

  return (
    <div id='layoutContainer'>
      {/* 상단바 */}
      <div id='topBar'>
        <TopBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          projectData={projectData}
        />
      </div>

      {/* 본문 전체 */}
      <div id='bodyArea'>
        <SideBar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onProjectSelect={projectDetail} />

        {/* 메인 영역 */}
        <div id='mainArea'>
          {/* main의 header */}
          <div id='mainHeader' className={isSidebarOpen ? 'mainShifted' : ''}>
            <p>프로젝트</p>
            {selectedProject ? (
              <div>
                <div id='projectHeader'>
                  <h2>{selectedProject}</h2>
                  
                  {/* ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️ 관리자만 manageprojectmodal 볼 수 있도록 수정하기 */}
                  <ManageProjectModal />
                </div>
                <div>
                  <button id='boardBtn' onClick={() => setSelectedTab('board')}>보드</button>
                  <button id='backLogBtn' onClick={() => setSelectedTab('backLog')}>백로그</button>
                  <button id='listBtn' onClick={() => setSelectedTab('list')}>목록</button>
                </div>

              </div>
            ) : (
              // 사용자가 아직 프로젝트 선택하기 전, 리스트 가장 상단에 있는 프로젝트 상세내용 띄워주도록 수정하기
              <h2>프로젝트를 선택해주세요.</h2>
            )}
          </div>
          {/* main의 Body */}
          <div id='mainBody' className={isSidebarOpen ? 'mainShifted' : ''}>
            {selectedProject ? (
              <div>
                {/* 여기에 프로젝트 상세 내역 출력할 예정 */}
                {renderMainContent()}
              </div>
            ) : null}
          </div>
        </div>

      </div>

    </div>
  )
}

export default Home;