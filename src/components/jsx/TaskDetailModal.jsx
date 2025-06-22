import React, { useState } from "react";
import Modal from "react-modal";
import '../css/TaskDetailModal.css';
import UpdateTaskModal from "./UpdateTaskModal.jsx";

function TaskDetailModal({ isOpen, onRequestClose, task }) {

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

    if (!task) {
        return null;
    }

    // '수정하기' 버튼 클릭 시 호출될 함수
    const handleUpdateClick = () => {
        setSelectedCard(task); // 현재 상세 보기 중인 task를 selectedCard에 저장
        setIsUpdateModalOpen(true);
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onRequestClose={onRequestClose}
                contentLabel="업무 상세 보기"
                style={{
                    content: {
                        width: "40%",
                        height: "auto",
                        left: "30%",
                        top: "20%",
                        maxHeight: "70%",
                        overflowY: "auto", 
                    },
                    overlay: { zIndex: 2000 },
                }}
            >
                <form id="DetailTaskForm">
                <h2 id="task-information">업무 상세 정보</h2>
                <div>
                    <h4>제목</h4>
                    <p>{task.title}</p>

                    <h4 id="explanationDetail">설명</h4>
                    <p>{task.description}</p>

                    <h4 id="deadlineDetail">마감기한</h4>
                    <p>{task.deadline}</p>

                    <h4 id="managerDetail">담당자</h4>
                    <p>{task.assignee_email}</p>

                    <h4 id="tagDetail">태그</h4>
                    <p>{task.tag}</p>

                    <h4 id="attachDetail">파일 첨부</h4>
                    {task.file_url ? (
                        <a href={task.file_url} target="_blank" rel="noopener noreferrer">
                            첨부 파일 다운로드
                        </a>
                    ) : (
                        <p>첨부 파일 없음</p>
                    )}
                </div>
                
                <button id="DetailcloseBtn" onClick={onRequestClose}>닫기</button>
                <button id="DetailchangeBtn" onClick={handleUpdateClick}>수정하기</button>
                </form>
            </Modal>

            {/* 수정 모달 */}
            <UpdateTaskModal
                isOpen={isUpdateModalOpen}
                onRequestClose={() => setIsUpdateModalOpen(false)}
                card={selectedCard}
            />
        </>
    );
}

export default TaskDetailModal;