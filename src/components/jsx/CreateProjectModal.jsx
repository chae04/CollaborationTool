import React, { useState } from 'react';
import Modal from 'react-modal';
import '../css/CreateProjectModal.css';
import InviteModal from './InviteModal.jsx';

function CreateProjectModal({ isOpen, onRequestClose }) {
    const [projectName, setProjectName] = useState('');
    const [projectDescription, setProjectDescription] = useState('');  // 변수명 수정
    const [projectAccess, setProjectAccess] = useState('');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [projectData, setProjectData] = useState(null); // 새로 추가

    // 프로젝트명 입력 핸들러
    const handleProjectName = (e) => {
        setProjectName(e.target.value);
    };

    // 프로젝트 설명
    const handleProjectDescription = (e) => {  // 함수명 수정
        setProjectDescription(e.target.value); // 변수명 수정
    }

    // 공개/비공개 선택
    const handleAccessChange = (e) => {
        setProjectAccess(e.target.value);
    };

    // 프로젝트 생성 시 동작
    const handleInvite = (e) => {
        e.preventDefault();

        if (!projectName.trim() || !projectDescription.trim() || !projectAccess.trim()) { // 변수명 수정
            alert('모든 정보를 입력해주세요.');
            return;
        }
        
        // 입력 필드 초기화
        setProjectName('');
        setProjectDescription('');  // 변수명 수정
        setProjectAccess('');

        // 모달 전환
        onRequestClose();
        setIsInviteModalOpen(true);

        // 초기화는 나중에 (예: InviteModal 내부에서 성공 시 초기화)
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
                    <input id='projectDescription' type='text' placeholder='프로젝트 설명' value={projectDescription} onChange={handleProjectDescription} /> {/* 변수명 수정 */}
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
                    description: projectDescription, // 변수명 수정
                    access: projectAccess
                }}
            />
        </div>
    );
}

export default CreateProjectModal;
