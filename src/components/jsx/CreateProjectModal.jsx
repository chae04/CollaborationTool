import React, { useState } from 'react';
import Modal from 'react-modal';
import '../css/CreateProjectModal.css';
import InviteModal from './InviteModal.jsx';

function CreateProjectModal({ isOpen, onRequestClose }) {
    const [selectedAccess, setSelectedAccess] = useState('');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    // 액세스 수준 저장
    const handleChange = (e) => {
        setSelectedAccess(e.target.value);
    };

    // 프로젝트 생성 모달 닫고, 팀원 초대 모달 열기
    const handleInvite = (e) => {
        e.preventDefault();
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
                        // 나중에 제대로 중앙 맞추기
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
                    <input type='text' placeholder='프로젝트명' />
                    <input type='text' placeholder='키' />
                    <select id="project" value={selectedAccess} onChange={handleChange}>
                        <option value="" disabled hidden>액세스 수준 선택</option>
                        <option value="private">비공개</option>
                        <option value="restricted">제한</option>
                        <option value="ongoing">진행 중</option>
                    </select>
                    <button onClick={handleInvite}>프로젝트 생성</button>
                </form>
                <button onClick={onRequestClose}>취소</button>
            </Modal>

            {/* 팀원 초대 모달 */}
            <InviteModal
                isOpen={isInviteModalOpen}
                onRequestClose={() => setIsInviteModalOpen(false)}
            />
        </div>



    )


}

export default CreateProjectModal;