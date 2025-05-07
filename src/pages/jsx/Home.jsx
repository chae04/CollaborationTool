import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';

import manageProjecImg from '../../img/manageProject.png';
import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 사이드바 열렸는지 확인
  const [selectedProject, setSelectedProject] = useState(null);  // 선택된 프로젝트 저장
  const [projectData, setProjectData] = useState(null);


  //서버 테스트용
  useEffect(() => {
    if (selectedProject) {
      console.log("API 요청 보냄");  // 추가
      fetch(`${process.env.REACT_APP_API_URL}/api/test/`)
        .then((res) => res.json())
        .then((data) => {
          console.log("서버 응답:", data);  // 추가
          setProjectData(data);
        })
        .catch((err) => console.error('API 요청 실패:', err));
    }
  }, [selectedProject]);


  // 선택된 프로젝트의 상세내용 출력
  const projectDetail = (name) => {
    console.log("선택된 프로젝트:", name); //test용 삭제할거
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
                <div id='projectHeader'>
                  <h2>{selectedProject}</h2>
                  <ManageProjectModal />
                </div>
                <div>
                  <button>보드</button>
                  <button>백로그</button>
                  <button>목록</button>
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
                

              </div>
            ) : null}
          </div>
        </div>
        
      </div>
    
    </div>
  )
}

export default Home;