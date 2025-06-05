import React, { useState } from "react";
import '../css/CreateTaskModal.css'
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';

function CreateTaskModal({ isOpen, onRequestClose, status }) {

    const [taskData, setTaskData] = useState({
        project_id: '',
        title: '',
        assignee_email: '',
        status: '',
        description: '',
        access: '',
        deadline: '',
        tag: ''
    });

    const [apiMessage, setApiMessage] = useState('');
    const navigate = useNavigate();

    const handle = async (e) => {
        e.preventDefault();

        // ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️ 현재 로그인 한 사용자 이메일 가져와야 함
        const curUserEmail = 'test';
        // ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️ 현재 클릭된 프로젝트 아이디 가져오기
        const curProjectId = 1;

        const newTaskData = {
            ...taskData,
            project_id: curProjectId,
            title: taskData.title,
            assignee_email: taskData.assignee_email,
            status: status,
            description: taskData.description,
            access: taskData.access,
            deadline: taskData.deadline,
            tag: taskData.tag
        };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/${curProjectId}/task`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newTaskData),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('프로젝트 생성 성공: ', data);
                setApiMessage('프로젝트 생성 성공');
                navigate('/');
            }
            else {
                console.log('프로젝트 생성 실패: ', data);
                setApiMessage('프로젝트 생성 실패');
            }
        }
        catch (err) {
            console.error('에러: ', err);
            setApiMessage('서버 오류로 프로젝트 생성 실패');
        }
    }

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
                <h2>{status}</h2>


                <form onSubmit={handle} id="taskForm">
                    <input
                        type="text"
                        name="title"
                        placeholder="스크럼 제목"
                        value={taskData.title}
                        onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                    />

                    <h4>설명</h4>
                    <input
                        type="text"
                        name="description"
                        placeholder="설명 편집"
                        value={taskData.description}
                        onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                    />

                    <h4>마감기한</h4>
                    <input
                        type="text"
                        name="deadline"
                        placeholder="마감 기한"
                        value={taskData.deadline}
                        onChange={(e) => setTaskData({ ...taskData, deadline: e.target.value })}
                    />

                    <h4>담당자</h4>
                    <input
                        type="text"
                        name="assignee_email"
                        placeholder="담당자"
                        value={taskData.assignee_email}
                        onChange={(e) => setTaskData({ ...taskData, assignee_email: e.target.value })}
                    />

                    <h4>태그</h4>
                    <input
                        type="text"
                        name="tag"
                        placeholder="태그"
                        value={taskData.tag}
                        onChange={(e) => setTaskData({ ...taskData, tag: e.target.value })}
                    />

                    <button type="submit">등록</button>
                </form>

            </Modal>
        </div>
    )
}

export default CreateTaskModal;