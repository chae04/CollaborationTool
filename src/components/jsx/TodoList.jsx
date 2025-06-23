import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Column from './Column.jsx';

function TodoList({ refreshTrigger, setTaskRefreshFlag }) {
    const { projectId } = useParams();
    const [tasks, setTasks] = useState([]);
    const [members, setMembers] = useState([]);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        })
            .then(async res => {
                if (!res.ok) {
                    console.warn(`할 일 가져오기 실패: HTTP ${res.status}`);
                    throw new Error("API 요청 실패");
                }
                return res.json();
            })
            .then(data => {
                const filtered = data.tasks.filter(task => task.status === 'To Do');
                setTasks(filtered);
                setMembers(data.members);
            })
            .catch(() => {
                console.warn("할 일 데이터를 불러오는 중 오류 발생");
            });
    }, [projectId, refreshTrigger]);


    const data = tasks.map(task => ({
        id: String(task.task_number),
        content: task.title,
        status: task.status,
        description: task.description,
    }));

    return (
        <div id='colBox'>
            {data.length === 0 ? (
                <p style={{ textAlign: 'center', marginTop: '20px' }}>할 일이 없습니다.</p>
            ) : (
                <Column
                    cards={data}
                    title="todo"
                    members={members}
                    onStatusUpdate={() => setTaskRefreshFlag(prev => !prev)}
                />
            )}
        </div>
    );
}

export default TodoList;
