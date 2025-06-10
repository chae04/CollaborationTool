import React, { useState, useEffect } from 'react';
import TopBar from '../../components/jsx/TopBar';
import SideBar from '../../components/jsx/SideBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';
import Board from '../../components/jsx/Board';
import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedTab, setSelectedTab] = useState('board');
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    fetch(`${process.env.REACT_APP_API_URL}/api/me/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.email) setUserInfo(data);
        else console.error('me API error', data);
      })
      .catch(err => console.error(err));
  }, []);

  const projectDetail = name => setSelectedProject(name);

  const renderMainContent = () => {
    if (!selectedProject) return null;
    if (selectedTab === 'board') return <Board />;
    if (selectedTab === 'backLog') return <h2>백로그 선택됨</h2>;
    if (selectedTab === 'list') return <h2>목록 선택됨</h2>;
  };

  return (
    <div id="layoutContainer">
      <TopBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        userInfo={userInfo}
      />

      <div id="bodyArea">
        <SideBar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          onProjectSelect={projectDetail}
        />

        <div id="mainArea">
          <div id="mainHeader" className={isSidebarOpen ? 'mainShifted' : ''}>
            <p>프로젝트</p>
            {selectedProject ? (
              <>
                <div id="projectHeader">
                  <h2>{selectedProject}</h2>
                  <ManageProjectModal />
                </div>
                <div>
                  <button onClick={() => setSelectedTab('board')}>보드</button>
                  <button onClick={() => setSelectedTab('backLog')}>백로그</button>
                  <button onClick={() => setSelectedTab('list')}>목록</button>
                </div>
              </>
            ) : (
              <h2>프로젝트를 선택해주세요.</h2>
            )}
          </div>

          <div id="mainBody" className={isSidebarOpen ? 'mainShifted' : ''}>
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;