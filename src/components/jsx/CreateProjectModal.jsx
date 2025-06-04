import React, { use, useState } from 'react';
import Modal from 'react-modal';
import '../css/CreateProjectModal.css';
import InviteModal from './InviteModal.jsx';

function CreateProjectModal({ isOpen, onRequestClose }) {
    const [projectName, setProjectName] = useState('');
    const [projectDescription, setProjectDescription] = useState('');
    const [projectAccess, setProjectAccess] = useState('');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    // 프로젝트명
    const handleProjectName = (e) => {
        setProjectName(e.target.value);
    }

    // 프로젝트 설명
    const handleProjectDescription = (e) => {
        setProjectDescription(e.target.value);
    }

    // 액세스 수준
    const handleAccessChange = (e) => {
        setProjectAccess(e.target.value);
    };

    // 프로젝트 생성 모달 닫고, 팀원 초대 모달 열기
    const handleInvite = (e) => {
        e.preventDefault();

        if (!projectName.trim() || !projectDescription.trim() || !projectAccess.trim()) {
            alert('모든 정보를 입력해주세요.');
            return;
        }
        
        // 입력 필드 초기화
        setProjectName('');
        setProjectDescription('');
        setProjectAccess('');

        onRequestClose();
        setIsInviteModalOpen(true);
    };

    return (
        <div>
            <Modal
                isOpen={isOpen}
                onRequestClose={onRequestClose}
                contentLabel='프로젝트 생성'
                style={{
                    content: {
                        width: '40%',
                        height: '40%',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        padding: '50px'
                    },
                    overlay: {
                        zIndex: 2000
                    }
                }}
            >
                <h2 id='project-modalTitle'>프로젝트 생성</h2>

                <form id='createProjectForm'>
                    <input id='projectName' type='text' placeholder='프로젝트명' value={projectName} onChange={handleProjectName}/>
                    <input id='projectDescription' type='text' placeholder='프로젝트 설명' value={projectDescription} onChange={handleProjectDescription} />
                    <select id="projectAccess" value={projectAccess} onChange={handleAccessChange}>
                        <option value="" disabled hidden>액세스 수준 선택</option>
                        <option value="1">공개</option>
                        <option value="0">비공개</option>
                    </select>
                    <button onClick={handleInvite}>프로젝트 생성</button>
                </form>
                <button onClick={onRequestClose}>취소</button>
            </Modal>

            {/* 팀원 초대 모달 */}
            <InviteModal
                isOpen={isInviteModalOpen}
                onRequestClose={() => setIsInviteModalOpen(false)}
                projectData = {{
                    name: projectName,
                    description: projectDescription,
                    access: projectAccess
                }}
            />
        </div>



    )


}

export default CreateProjectModal;