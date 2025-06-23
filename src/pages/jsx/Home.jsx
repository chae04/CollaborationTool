import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SideBar from '../../components/jsx/SideBar';
import TopBar from '../../components/jsx/TopBar';
import ManageProjectModal from '../../components/jsx/ManageProjectModal';
import TodoList from '../../components/jsx/TodoList.jsx';
import InProgressList from '../../components/jsx/InProgressList.jsx';
import DoneList from '../../components/jsx/DoneList.jsx';
import addImg from '../../img/add.png';
import CreateTaskModal from "../../components/jsx/CreateTaskModal.jsx";
import membersImg from '../../img/members.png';
import MemberModal from '../../components/jsx/MembersModal.jsx';

import '../css/Home.css';

function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectData, setProjectData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('todo');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [taskRefreshFlag, setTaskRefreshFlag] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  const { projectId } = useParams();
  const navigate = useNavigate();

  // JWT 토큰 디코딩 함수
  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("JWT 파싱 오류:", e);
      return null;
    }
  };

  // 프론트에서 로그인 사용자 정보 추출
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decoded = parseJwt(token);
    if (decoded) {
      console.log("프론트에서 추출된 사용자 정보:", decoded);
      setUserInfo({
        user_id: decoded.user_id || '',
        name: decoded.name || '',
        email: decoded.email || '',
      });
    }
  }, []);

  // 프로젝트 목록 가져오기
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

        if (data.length > 0) {
          const foundProject = data.find(p => String(p.id) === String(projectId));
          if (foundProject) {
            setSelectedProject(foundProject);
          } else {
            const firstProject = data[0];
            setSelectedProject(firstProject);
            navigate(`/Home/${firstProject.id}`);
          }
        }
      } catch (error) {
        console.error('프로젝트 불러오기 실패:', error);
      }
    };

    fetchProjects();
  }, [projectId]);

  const projectDetail = (project) => {
    console.log("선택된 프로젝트:", project.name);
    setSelectedProject(project);
    navigate(`/Home/${project.id}`);
  };

  const renderMainContent = () => {
    if (!selectedProject) return;

    switch (selectedTab) {
      case 'todo':
        return <TodoList refreshTrigger={taskRefreshFlag} setTaskRefreshFlag={setTaskRefreshFlag} />;
      case 'inProgress':
        return <InProgressList refreshTrigger={taskRefreshFlag} setTaskRefreshFlag={setTaskRefreshFlag} />;
      case 'done':
        return <DoneList refreshTrigger={taskRefreshFlag} setTaskRefreshFlag={setTaskRefreshFlag} />;
      default:
        return <div>선택된 탭이 없습니다.</div>;
    }
  };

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
          <div id='mainHeader' className={isSidebarOpen ? 'mainShifted' : ''}>
            <p>프로젝트</p>
            {selectedProject ? (
              <div>
                <div id='projectHeader'>
                  <h2>{selectedProject.name}</h2>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    

                    {/* 멤버 보기 버튼 */}
                    <img
                      id='membersImg'
                      src={membersImg}
                      alt="멤버 목록"
                      onClick={() => setIsMemberModalOpen(true)}
                      style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                    />

                    {/* 관리자 전용 */}
                    {selectedProject?.members?.some(
                      m => m.email === userInfo?.user_id && m.role === 'admin'
                    ) && (
                        <ManageProjectModal project={selectedProject} />
                      )}
                  </div>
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
                <MemberModal
                  isOpen={isMemberModalOpen}
                  onRequestClose={() => setIsMemberModalOpen(false)}
                  members={selectedProject?.members || []}
                />

              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
