import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Column from './Column.jsx';

function TodoList() {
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
                    const errText = await res.text();
                    throw new Error(`HTTP ${res.status}: ${errText}`);
                }
                return res.json();
            })
            .then(data => {
                const filtered = data.tasks.filter(task => task.status === 'To Do');
                setTasks(filtered);
                setMembers(data.members);
            })
            .catch(err => console.error('할 일 가져오기 실패:', err));
    }, [projectId]);

    const data = tasks.map(task => ({
        id: String(task.task_number),
        content: task.title,
    }));

    return (
        <div id='colBox'>
            {data.length === 0 ? (
                <p style={{ textAlign: 'center', marginTop: '20px' }}>할 일이 없습니다.</p>
            ) : (
                <Column cards={data} title="todo" members={members} />
            )}
        </div>
    );

}

export default TodoList;
