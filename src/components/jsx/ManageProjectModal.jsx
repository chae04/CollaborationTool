import React, { useState } from 'react';
import '../css/ManageProjectModal.css';
import manageProjectImg from '../../img/manageProject.png';
import Modal from 'react-modal';
import AddMemberModal from './AddMemberModal.jsx';

function ManageProjectModal({ projectId }) {
    const [isManageProjectOpen, setIsManageProjectOpen] = useState(false); // 프로젝트 관리 모달 열렸는지 확인
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    const handleInvite = (e) => {
        e.preventDefault();
        setIsManageProjectOpen(false);
        setIsInviteModalOpen(true);
    };

    const handleDeleteProject = async () => {
        const confirmDelete = window.confirm("정말 이 프로젝트를 삭제하시겠습니까?");
        if (!confirmDelete) return;

        const token = localStorage.getItem('token');

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/projects/${projectId}/delete/`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            const data = await res.json();

            if (res.ok) {
                alert("프로젝트가 삭제되었습니다.");
                window.location.href = "/Home";
            } else {
                alert(data.error || "삭제 실패");
            }
        } catch (err) {
            console.error("삭제 요청 실패:", err);
            alert("서버 오류 발생");
        }
    };


    return (
        <div>
            <img id='manageProjectImg' src={manageProjectImg} onClick={() => setIsManageProjectOpen(true)} />
            <Modal
                isOpen={isManageProjectOpen}
                style={{
                    content: {
                        width: '20%',
                        height: '18%',
                        left: '27%',
                        top: '13%'
                    },
                    overlay: {
                        zIndex: 2000
                    }
                }}
            >
                <button onClick={handleInvite}>사용자 추가</button>
                <button onClick={handleDeleteProject}>프로젝트 삭제</button>

                <button onClick={() => setIsManageProjectOpen(false)}>닫기</button>
            </Modal>

            {/* 팀원 초대 모달 */}
            <AddMemberModal
                isOpen={isInviteModalOpen}
                onRequestClose={() => setIsInviteModalOpen(false)}
                projectId={projectId}
            />
        </div>
    )
}

export default ManageProjectModal;