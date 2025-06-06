import React, { useState } from "react";
import '../css/Column.css';
import ListComponent from '../jsx/ListComponent.jsx';
import addImg from '../../img/add.png';
import CreateTaskModal from "./CreateTaskModal.jsx";
import UpdateTaskModal from "./UpdateTaskModal.jsx";

function Column({ title, cards }) {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

    // '이슈 만들기' 클릭
    const handleTask = (e) => {
        e.preventDefault();
        setIsTaskModalOpen(true);
    };

    // 이슈 클릭하면 update 모달 열기
    const handleCardClick = (card) => {
        setSelectedCard(card);
        setIsUpdateModalOpen(true);
    };

    return (
        <div className="col">
            <h4>{title}</h4>
            <hr />
            {cards.map(card => (
                <div key={card.id} onClick={() => handleCardClick(card)}>
                    <ListComponent componentId={card.id} card={card} />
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

            {/* 수정 모달 */}
            <UpdateTaskModal
                isOpen={isUpdateModalOpen}
                onRequestClose={() => setIsUpdateModalOpen(false)}
                card={selectedCard}
            />
        </div>
    );
}

export default Column;
