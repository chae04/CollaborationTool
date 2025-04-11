import React, { useState } from 'react';
import sideBarImg from '../img/sideBar.png';
import addProjectImg from '../img/addProject.png';
import './SideBar.css';
import CreateProjectModal from './CreateProjectModal';

function SideBar({isOpen, setIsOpen}) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  return (
    <div>
      {/* 사이드바가 열려있으면 닫고, 닫혀있으면 열고 */}
      <img id='sideBarBtn' src={sideBarImg} alt='사이드바' onClick={() => setIsOpen(!isOpen)} />

      <div id='projectList' className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div id='projectHeader'>
          <p>프로젝트</p>
          <img id='createProjectBtn' src={addProjectImg} alt='프로젝트 추가' onClick={() => setIsProjectModalOpen(true)}></img>
        </div>
        
        {/* 여기에 프로젝트 목록 보여주기 */}
      </div>
      
      <CreateProjectModal
        isOpen={isProjectModalOpen}
        onRequestClose={() => setIsProjectModalOpen(false)}
        onClick={() => setIsProjectModalOpen(true)}

      />
    </div>
  )
}

export default SideBar;