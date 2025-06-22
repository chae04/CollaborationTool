import React, { useState } from "react";
import Modal from "react-modal";
import '../css/TaskDetailModal.css';
import UpdateTaskModal from "./UpdateTaskModal.jsx";
import "../css/TaskDetail.css"
import { useParams } from "react-router-dom";

function TaskDetailModal({ isOpen, onRequestClose, task, members }) {
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);
    const { projectId } = useParams();

    if (!task) return null;

    const handleUpdateClick = () => {
        setSelectedCard(task);
        console.log("수정하기로 넘길 task 정보:", task);
        setIsUpdateModalOpen(true);
    };

    const handleDelete = async () => {
        const confirmed = window.confirm("정말 이 업무를 삭제하시겠습니까?");
        if (!confirmed) return;

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/delete`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });

            if (!res.ok) {
                alert("삭제 실패");
                return;
            }

            alert("삭제 완료!");
            onRequestClose(); // 상세 모달 닫기
        } catch (err) {
            console.error("삭제 오류:", err);
            alert("서버 오류로 삭제 실패");
        }
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onRequestClose={onRequestClose}
                contentLabel="업무 상세 보기"
                style={{
                    content: {
                        width: "70%",
                        height: "80%",
                        left: "15%",
                        top: "10%",
                        borderRadius: "10px",
                        background: "#fff",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                    },
                    overlay: { zIndex: 2000 },
                }}
            >
                <div className="task-detail-layout">
                    <div className="task-detail-left">
                        <h2 className="task-detail-title">{task.title}</h2>
                        <div className="task-detail-section">
                            <strong>설명</strong>
                            <p>{task.description}</p>
                        </div>

                        {/* 활동/댓글 영역: 이 부분은 임의로 구조 예시 */}
                        <div className="task-detail-section">
                            <strong>활동</strong>
                            {/* 탭, 댓글 폼 등 필요에 따라 구현 */}
                            <div className="task-comment-box">
                                <span className="comment-usericon">🙂</span>
                                <textarea className="comment-input" placeholder="댓글 추가..." />
                            </div>
                        </div>
                    </div>

                    <form id="DetailTaskForm">
                        <div className="task-detail-box">
                            <h2 id="task-information">업무 상세 정보</h2>
                            <div>
                                <h4>제목</h4>
                                <p>{task.title}</p>

                                <h4 id="explanationDetail">설명</h4>
                                <p>{task.description}</p>

                                <h4 id="deadlineDetail">마감기한</h4>
                                <p>{task.due_date}</p>

                                <h4 id="managerDetail">담당자</h4>
                                <p>{task.assignee}</p>

                                <h4 id="tagDetail">태그</h4>
                                {task.tags && task.tags.length > 0 ? (
                                    <ul>
                                        {task.tags.map((tag, index) => (
                                            <li key={index}>#{tag}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>태그 없음</p>
                                )}


                                <h4 id="attachDetail">파일 첨부</h4>
                                {task.file_url ? (
                                    <a href={task.file_url} target="_blank" rel="noopener noreferrer">
                                        첨부 파일 다운로드
                                    </a>
                                ) : (
                                    <p>첨부 파일 없음</p>
                                )}
                            </div>
                        </div>
                    </form>
                </div>

                <div id="taskDetailBtnBox">
                    <button id="DetailcloseBtn" onClick={onRequestClose}>닫기</button>
                    <button id="DetailchangeBtn" onClick={handleUpdateClick}>수정하기</button>
                    <button onClick={handleDelete}>삭제하기</button>
                </div>
            </Modal>

            <UpdateTaskModal
                isOpen={isUpdateModalOpen}
                onRequestClose={() => setIsUpdateModalOpen(false)}
                onUpdateSuccess={() => {
                    setIsUpdateModalOpen(false);
                    onRequestClose();
                }}
                task={selectedCard}
                users={members}
            />
        </>
    );
}

export default TaskDetailModal;
