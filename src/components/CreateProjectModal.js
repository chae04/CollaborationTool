import React, {useState} from 'react';
import Modal from 'react-modal';

function CreateProjectModal({ isOpen, onRequestClose }) {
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
            <button onClick={onRequestClose}>닫기</button>
        </Modal>
    )
    
  
}

export default CreateProjectModal;