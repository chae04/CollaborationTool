import React, { useState, useRef, useEffect } from "react";
import Modal from "react-modal";
import UpdateTaskModal from "./UpdateTaskModal.jsx";
import "../css/TaskDetailModal.css";
import "../css/TaskDetail.css";
import { useParams } from "react-router-dom";

function TaskDetailModal({ isOpen, onRequestClose, task, members, onDeleteSuccess }) {
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);
    const { projectId } = useParams();
    const editableRef = useRef(null);
    const [comments, setComments] = useState([]);
    const [commentInput, setCommentInput] = useState("");

    // 댓글 목록 불러오기
    const fetchComments = async () => {
        if (!task) return;

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/comments/`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json"
                }
            });

            if (!res.ok) throw new Error("댓글 불러오기 실패");

            const data = await res.json();
            setComments(data);
        } catch (err) {
            console.error("댓글 불러오기 오류:", err);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [task, projectId]);

    if (!task) return null;

    const handleAddComment = async () => {
        const value = commentInput.trim();
        if (!value) return;

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/comments/create/`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ content: value })
            });

            if (!res.ok) {
                console.error("댓글 등록 실패");
                alert("댓글 등록 실패");
                return;
            }

            setCommentInput("");  // 입력창 비우기
            fetchComments();      // 댓글 다시 불러오기
        } catch (err) {
            console.error("댓글 등록 중 오류:", err);
            alert("댓글 등록 중 오류 발생");
        }
    };

    const handleUpdateClick = () => {
        setSelectedCard(task);
        setIsUpdateModalOpen(true);
    };

    const handleDeleteComment = async (commentNumber) => {
        const confirmed = window.confirm("정말 이 댓글을 삭제하시겠습니까?");
        if (!confirmed) return;

        try {
            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/comments/${commentNumber}/delete/`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (!res.ok) {
                console.error("댓글 삭제 실패");
                alert("댓글 삭제 실패");
                return;
            }

            // 성공했으면 댓글 새로고침
            fetchComments();
        } catch (err) {
            console.error("댓글 삭제 중 오류:", err);
            alert("서버 오류로 삭제 실패");
        }
    };


    const handleDelete = async () => {
        const confirmed = window.confirm("정말 이 업무를 삭제하시겠습니까?");
        if (!confirmed) return;

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/delete/`, {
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
            if (onDeleteSuccess) onDeleteSuccess();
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

                        <strong>댓글</strong>
                        <div className="commentRow">
                            <textarea
                                className="comment-editable"
                                placeholder="댓글 추가..."
                                value={commentInput}
                                onChange={(e) => setCommentInput(e.target.value)}
                                style={{
                                    minHeight: "80px",
                                    padding: "10px",
                                    border: "1px solid #ccc",
                                    borderRadius: "10px",
                                    fontSize: "13px",
                                    outline: "none",
                                    width: "100%"
                                }}
                            />
                            <button id="add-comment-btn" type="button" onClick={handleAddComment}>댓글 추가</button>
                        </div>

                        <div className="comment-list">
                            {comments.length > 0 ? (
                                comments.map(comment => (
                                    <div className="comment-item" key={comment.comment_number}>
                                        <div className="comment-row">
                                            <div className="comment-left">
                                                <strong>{comment.user_email || '익명'}</strong>
                                                <span className="comment-date">
                                                    {new Date(comment.created_at).toLocaleString()}
                                                </span>
                                                <div className="comment-content">{comment.content}</div>
                                            </div>
                                            <div className="comment-actions">
                                                <button onClick={() => handleDeleteComment(comment.comment_number)}>삭제</button>
                                            </div>
                                        </div>
                                    </div>

                                ))
                            ) : (
                                <p className="no-comment">아직 댓글이 없습니다.</p>
                            )}
                        </div>



                    </div>

                    <form id="DetailTaskForm">
                        <div className="task-detail-box">
                            <h3 id="task-information">업무 상세 정보</h3>
                            <div>
                                <h4>제목</h4>
                                <p>{task.title}</p>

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
                    <button onClick={handleDelete}>삭제하기</button>
                    <button id="DetailchangeBtn" onClick={handleUpdateClick}>수정하기</button>
                    <button id="DetailcloseBtn" onClick={onRequestClose}>닫기</button>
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
