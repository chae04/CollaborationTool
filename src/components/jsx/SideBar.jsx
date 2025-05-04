import React, { useState } from 'react';
import sideBarImg from '../../img/sideBar.png';
import addProjectImg from '../../img/addProject.png';
import '../css/SideBar.css';
import CreateProjectModal from './CreateProjectModal';
import ProjectItem from './ProjectItem';

function SideBar({isOpen, setIsOpen, onProjectSelect}) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  return (
    <div>
      {/* 사이드바가 열려있으면 닫고, 닫혀있으면 열고 */}
      <img id='sideBarBtn' src={sideBarImg} alt='사이드바' onClick={() => setIsOpen(!isOpen)} />

      {/* 사이드바 */}
      <div id='projectList' className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div id='projectHeader'>
          <p>프로젝트</p>
          <img id='createProjectBtn' src={addProjectImg} alt='프로젝트 추가' onClick={() => setIsProjectModalOpen(true)}></img>
        </div>
        
        {/* 여기에 프로젝트 목록 보여주기 */}
        <div id='projectItems'>
          <ProjectItem name={'테스트 프로젝트1'} onProjectSelect={onProjectSelect} />
          <ProjectItem name={'테스트 프로젝트2'} onProjectSelect={onProjectSelect} />
          <ProjectItem name={'테스트 프로젝트3'} onProjectSelect={onProjectSelect} />
          <ProjectItem name={'테스트 프로젝트4'} onProjectSelect={onProjectSelect} />
          <ProjectItem name={'테스트 프로젝트5'} onProjectSelect={onProjectSelect} />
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