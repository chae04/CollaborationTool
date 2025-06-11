import React, { useState } from "react";
import '../css/Column.css';
import TaskComponent from './TaskComponent.jsx';
import addImg from '../../img/add.png';
import CreateTaskModal from "./CreateTaskModal.jsx";
import TaskDetailModal from './TaskDetailModal';

function Column({ title, cards }) {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    // '이슈 만들기' 클릭
    const handleTask = (e) => {
        e.preventDefault();
        setIsTaskModalOpen(true);
    };

    // task 클릭하면 해당 task의 상세보기 모달 열기
    const handleOpenDetailModal = async (taskId) => {
        // API 호출해서 taskId에 해당하는 업무 정보 가져오기
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/task/${taskId}`);
            const data = await response.json();
            if (response.ok) {
                setSelectedTask(data);
                setIsDetailModalOpen(true);
            } else {
                alert('업무 정보를 불러오는데 실패했어요.');
            }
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
            <hr />
            {cards.map(card => (
                <div key={card.id} onClick={() => handleOpenDetailModal(card.id)}>
                    <TaskComponent componentId={card.id} card={card} />
                </div>
            ))}
            <div id="addIssue">
                <img src={addImg} id="addBtn" onClick={handleTask} alt="이슈 추가 버튼 이미지" />
                <p>이슈 만들기</p>
            </div>

            {/* 생성 모달 */}
            <CreateTaskModal
                isOpen={isTaskModalOpen}
                onRequestClose={() => setIsTaskModalOpen(false)}
                status={title}
            />

            {/* 상세보기 모달 */}
            <TaskDetailModal
                isOpen={isDetailModalOpen}
                onRequestClose={handleCloseDetailModal}
                task={selectedTask}
            />


        </div>
    );
}

export default Column;
