import React, { useState }  from "react";
import '../css/Column.css';
import Listcomponent from '../jsx/ListComponent.jsx';
import addImg from '../../img/add.png';
import CreateTaskModal from "./CreateTaskModal.jsx";

function Column({title, cards}) {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    // 프로젝트 생성 모달 닫고, 팀원 초대 모달 열기
    const handleTask = (e) => {
        e.preventDefault();
        // onRequestClose();
        setIsTaskModalOpen(true);
    };

    return (
        <div className="col">
            <h4>{title}</h4>
            <hr />
            {cards.map(card => (
                <Listcomponent key={card.id} componentId={card.id} card={card} />
            ))}
            <div id="addIssue">
                <img src={addImg} id="addBtn" onClick={handleTask} alt="이슈 추가 버튼 이미지"></img>
                <p>이슈 만들기</p>
            </div>
            
            {/* 스크럼 생성 모달 */}
            <CreateTaskModal
                isOpen={isTaskModalOpen}
                onRequestClose={() => setIsTaskModalOpen(false)}
                status={title}
            />
        </div>
    )
}

export default Column;