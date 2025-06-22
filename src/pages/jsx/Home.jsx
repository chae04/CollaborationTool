import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';
import TodoList from '../../components/jsx/TodoList.jsx';
import InProgressList from '../../components/jsx/InProgressList.jsx';
import DoneList from '../../components/jsx/DoneList.jsx';

import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 사이드바 열렸는지 확인
  const [selectedProject, setSelectedProject] = useState(null);  // 선택된 프로젝트 저장
  const [projectData, setProjectData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('todo');
  const [userInfo, setUserInfo] = useState(null);
  const { projectId } = useParams();
  const navigate = useNavigate();
  
  // 현재 로그인 한 사용자 확인용
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/api/me`, {
          credentials: 'include',
        });
        if (!res.ok) throw new Error('유저 정보 가져오기 실패');
        const data = await res.json();
        console.log('현재 로그인한 사용자:', data);
      } catch (err) {
        console.error('사용자 정보 로딩 실패:', err);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/api/me/`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          setUserInfo(data);
        }
        else {
          console.error('사용자 정보 요청 실패');
        }
      } catch (err) {
        console.error('에러:', err);
      }
    };

    fetchUser();
  }, []);


  //프로젝트 목록 가져오기
  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/projects/getprojects`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          credentials: 'include', // 쿠키 기반 인증이면 필수
        });

        if (!response.ok) throw new Error('서버 응답 실패');

        const data = await response.json();
        setProjectData(data);

        if (data.length > 0) {
          const foundProject = data.find(p => String(p.id) === String(projectId));
          if (foundProject) {
            setSelectedProject(foundProject);
          }
          else {
            const defaultProject = data[0];
            setSelectedProject(defaultProject);
            navigate(`/Home/${defaultProject.id}`);
          }
        }
      } catch (error) {
        console.error('프로젝트 불러오기 실패:', error);
      }
    };

    fetchProjects();
  }, [projectId]);

  // 선택된 프로젝트의 상세내용 출력
  const projectDetail = (project) => {
    console.log("선택된 프로젝트:", project.name);
    setSelectedProject(project);
    navigate(`/Home/${project.id}`);
  }

  // selectedTab의 값에 따라 다른 정보를 보여줌
  const renderMainContent = () => {
    if (!selectedProject) { return; }    // 프로젝트가 선택되지 않았을 때
    console.log();

    switch (selectedTab) {
      case 'todo': return <TodoList />
      case 'inProgress': return <InProgressList />
      case 'done': return <DoneList />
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
          userInfo={userInfo}
        />
      </div>

      {/* 본문 전체 */}
      <div id='bodyArea'>
        <SideBar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          onProjectSelect={projectDetail}
          projectData={projectData}
        />

        {/* 메인 영역 */}
        <div id='mainArea'>
          {/* main의 header */}
          <div id='mainHeader' className={isSidebarOpen ? 'mainShifted' : ''}>
            <p>프로젝트</p>
            {selectedProject ? (
              <div>
                <div id='projectHeader'>
                  <h2>{selectedProject.name}</h2>

                  {/* {selectedProject?.members?.some(
                    (m) => m.email === userInfo?.email && m.role === 'admin'
                  ) && ( */}
                      <ManageProjectModal projectId={selectedProject.id} />
                    {/* )} */}
                </div>

                <div>
                  <button id='todoBtn' className={selectedTab === 'todo' ? 'selected' : ''} onClick={() => setSelectedTab('todo')}>할 일</button>
                  <button id='inProgressBtn' className={selectedTab === 'inProgress' ? 'selected' : ''} onClick={() => setSelectedTab('inProgress')}>진행 중</button>
                  <button id='doneBtn' className={selectedTab === 'done' ? 'selected' : ''} onClick={() => setSelectedTab('done')}>완료</button>
                </div>

              </div>
            ) : (
              <h2>프로젝트를 선택해주세요.</h2>
            )}
          </div>
          {/* main의 Body */}
          <div id='mainBody' className={isSidebarOpen ? 'mainShifted' : ''}>
            {selectedProject ? (
              <div>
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