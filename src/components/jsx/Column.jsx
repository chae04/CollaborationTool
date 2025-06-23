import React, { useState } from "react";
import '../css/Column.css';
import TaskComponent from './TaskComponent.jsx';
import TaskDetailModal from './TaskDetailModal';
import { useParams } from "react-router-dom";

function Column({ cards, members, onStatusUpdate }) {
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const { projectId } = useParams();

    const handleOpenDetailModal = async (taskId) => {
        if (isDetailModalOpen) return;

        try {
            const response = await fetch(
                `${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${taskId}/detail/`,
                {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (!response.ok) {
                alert("업무 정보를 불러오기 실패.");
                return;
            }

            const data = await response.json();
            setSelectedTask(data);
            console.log("선택된 넘길 task 정보:", data);

            setIsDetailModalOpen(true);
        } catch (error) {
            console.error('업무 상세 정보 로딩 오류:', error);
            alert('서버 오류로 업무 정보를 불러올 수 없습니다.');
        }
    };

    const handleCloseDetailModal = () => {
        setIsDetailModalOpen(false);
        setSelectedTask(null);
    };

    return (
        <div className="col">
            {cards.map(card => (
                <div key={card.id} onClick={() => handleOpenDetailModal(card.id)}>
                    <TaskComponent
                        componentId={card.id}
                        card={card}
                        onStatusUpdate={onStatusUpdate}
                    />
                </div>
            ))}

            {/* 상세보기 모달 */}
            <TaskDetailModal
                isOpen={isDetailModalOpen}
                onRequestClose={handleCloseDetailModal}
                task={selectedTask}
                members={members}
                onDeleteSuccess={() => {
                    onStatusUpdate();
                    handleCloseDetailModal();
                }}
            />

        </div>
    );
}

export default Column;
