import React from "react";
import '../css/CreateScrumModal.css'
import Modal from 'react-modal';

function CreateScrumModal({ isOpen, onRequestClose }) {

    return (
        <div>
            <Modal
                isOpen={isOpen}
                onRequestClose={onRequestClose}
                contentLabel='스크럼 제목'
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
                }}>
                <form>
                    <input type="text" placeholder="스크럼 제목"></input>
                    <h4>설명</h4>
                    <input type="text" placeholder="설명 편집"></input>
                    <h4>활동</h4>
                    <input type="text" placeholder="글 추가"></input>
                    <h4>세부사항</h4>
                    <input type="text" placeholder="세부 사항"></input> <br/>
                    <button onClick={onRequestClose}>등록</button>
                </form>
            </Modal>
        </div>
    )
}

export default CreateScrumModal;