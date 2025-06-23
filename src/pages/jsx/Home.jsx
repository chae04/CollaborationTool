import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';
import TodoList from '../../components/jsx/TodoList.jsx';
import InProgressList from '../../components/jsx/InProgressList.jsx';
import addImg from '../../img/add.png';
import CreateTaskModal from "../../components/jsx/CreateTaskModal.jsx";
import DoneList from '../../components/jsx/DoneList.jsx';


import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 사이드바 열렸는지 확인
  const [selectedProject, setSelectedProject] = useState(null);  // 선택된 프로젝트 저장
  const [projectData, setProjectData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('todo');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [taskRefreshFlag, setTaskRefreshFlag] = useState(false);
  // const [refreshTrigger, setRefreshTrigger] = useState(false);
  const { projectId } = useParams();
  const navigate = useNavigate();

  // 현재 로그인 한 사용자 확인용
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
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/getprojects/`, {
          method: "GET",
          headers: {
            'Authorization': `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) throw new Error('서버 응답 실패');

        const data = await response.json();
        setProjectData(data);

        // 초기 선택 프로젝트 지정 (가장 최근 걸로)
        if (data.length > 0) {
          const foundProject = data.find(p => String(p.id) === String(projectId));
          if (foundProject) {
            setSelectedProject(foundProject);
          }
          else {
            const firstProject = data[0];
            setSelectedProject(firstProject);
            navigate(`/Home/${firstProject.id}`);
          }
        }
      }
      catch (error) {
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


    switch (selectedTab) {
      case 'todo': return <TodoList refreshTrigger={taskRefreshFlag}   setTaskRefreshFlag={setTaskRefreshFlag}/>
      case 'inProgress': return <InProgressList refreshTrigger={taskRefreshFlag}   setTaskRefreshFlag={setTaskRefreshFlag}/>
      case 'done': return <DoneList refreshTrigger={taskRefreshFlag}   setTaskRefreshFlag={setTaskRefreshFlag}/>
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
                  <ManageProjectModal project={selectedProject} />
                  {/* )} */}
                </div>

                <div id='tabButtons'>
                  <button id='todoBtn' className={selectedTab === 'todo' ? 'selected' : ''} onClick={() => setSelectedTab('todo')}>할 일</button>
                  <button id='inProgressBtn' className={selectedTab === 'inProgress' ? 'selected' : ''} onClick={() => setSelectedTab('inProgress')}>진행 중</button>
                  <button id='doneBtn' className={selectedTab === 'done' ? 'selected' : ''} onClick={() => setSelectedTab('done')}>완료</button>
                  <button id='createTaskBtn' onClick={() => setIsCreateModalOpen(true)}>
                    <img src={addImg} alt="이슈 추가" style={{ width: '10px', marginRight: '6px' }} />
                    Task 추가
                  </button>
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

                <CreateTaskModal
                  isOpen={isCreateModalOpen}
                  onRequestClose={() => setIsCreateModalOpen(false)}
                  status={selectedTab}
                  users={selectedProject.members || []}
                  onCreateSuccess={() => {
                    setIsCreateModalOpen(false);
                    setTaskRefreshFlag(prev => !prev);
                  }}
                />
              </div>
            ) : null}
          </div>
        </div>

      </div>

    </div>
  )
}

export default Home;