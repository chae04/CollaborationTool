import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import sideBarImg from '../../img/sideBar.png';
import addProjectImg from '../../img/addProject.png';
import '../css/SideBar.css';
import CreateProjectModal from './CreateProjectModal';
import ProjectItem from './ProjectItem';

function SideBar({ isOpen, setIsOpen, onProjectSelect, projectData }) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleProjectClick = (project) => {
    onProjectSelect(project);
    navigate(`/Home/${project.id}`);
  }
  return (
    <div>
      {/* 사이드바 */}
      <div id='projectList' className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div id='projectHeader'>
          <p>프로젝트</p>
          <img id='createProjectBtn' src={addProjectImg} alt='프로젝트 추가' onClick={() => setIsProjectModalOpen(true)}></img>
        </div>

        {/* 프로젝트 목록 */}
        <div id='projectItems'>
          {projectData?.length > 0 ? (
            projectData.map((project) => (
              <ProjectItem
                key={project.id}
                name={project.name}
                onClick={() => handleProjectClick({ name: project.name, id: project.id })}
              />
            ))
          ) : (
            <p style={{ padding: '0.2rem', color: '#999' }}>
              참여 중인 프로젝트 없음.
            </p>
          )}

          {/* ❌❌❌❌❌❌❌❌ 나중에 지울것 */}
          {/* <ProjectItem id={2} name={'테스트 프로젝트2'} onClick={() => handleProjectClick({ name: '테스트 프로젝트2', id: 2 })} />
          <ProjectItem id={3} name={'테스트 프로젝트3'} onClick={() => handleProjectClick({ name: '테스트 프로젝트3', id: 3 })} />
          <ProjectItem id={4} name={'테스트 프로젝트4'} onClick={() => handleProjectClick({ name: '테스트 프로젝트4', id: 4 })} />
          <ProjectItem id={5} name={'테스트 프로젝트5'} onClick={() => handleProjectClick({ name: '테스트 프로젝트5', id: 5 })} /> */}
        </div>
      </div>

      {/* 프로젝트 생성 모달 */}
      <CreateProjectModal
        isOpen={isProjectModalOpen}
        onRequestClose={() => setIsProjectModalOpen(false)}
      />
    </div>
  )
}

export default SideBar;