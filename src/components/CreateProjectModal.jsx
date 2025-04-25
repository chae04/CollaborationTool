import React, {useState} from 'react';
import Modal from 'react-modal';
import './CreateProjectModal.css';

function CreateProjectModal({ isOpen, onRequestClose }) {
    const [selectedAccess, setSelectedAccess] = useState('');

    const handleChange = (e) => {
        setSelectedAccess(e.target.value);
      };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            contentLabel='프로젝트 생성'
            style={{
                content: {
                    // 나중에 제대로 중앙 맞추기
                    width: '40%',
                    height: '55%',
                    left: '35%',
                    top: '25%'
                },
                overlay: {
                    zIndex: 2000
                }
            }}
            >
            <h2>프로젝트 생성</h2>

            <form id='createProjectForm'>
                <input type='text' placeholder='프로젝트명'/>
                <input type='text' placeholder='키' />
                <select id="project" value={selectedAccess} onChange={handleChange}>
                    <option value="" disabled hidden>액세스 수준 선택</option>
                    <option value="private">비공개</option>
                    <option value="restricted">제한</option>
                    <option value="ongoing">진행 중</option>
                </select>
                <button>프로젝트 생성</button>
            </form>
            <button onClick={onRequestClose}>취소</button>
        </Modal>
    )
    
  
}

export default CreateProjectModal;