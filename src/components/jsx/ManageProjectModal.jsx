import React, { useState } from 'react';
import '../css/ManageProjectModal.css';
import manageProjectImg from '../../img/manageProject.png';
import Modal from 'react-modal';

function ManageProjectModal() {
    const [isManageProjectOpen, setIsManageProjectOpen] = useState(false); // 프로젝트 관리 모달 열렸는지 확인

    return (
        <div>
            <img id='manageProjectImg' src={manageProjectImg} onClick={() => setIsManageProjectOpen(true)} />
            <Modal
                isOpen={isManageProjectOpen}
                style={{
                    content: {
                        width: '20%',
                        height: '30%',
                        left: '27%',
                        top: '19%'
                    },
                    overlay: {
                        zIndex: 2000
                    }
                }}
                >
                <button>사용자 추가</button>
                <button>프로젝트 삭제</button>
                
                <button onClick={() => setIsManageProjectOpen(false)}>닫기</button>
            </Modal>
        </div>
    )
}

export default ManageProjectModal;