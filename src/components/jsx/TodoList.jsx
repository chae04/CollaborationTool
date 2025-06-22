import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Column from './Column.jsx';

function TodoList() {
    const { projectId } = useParams();
    const [tasks, setTasks] = useState([]);
    // path('<int:project_id>/<int:task_number>/detail/', TaskDetailView.as_view(), name='task-detail'),

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/tasks/todo/${projectId}`)
            .then(res => res.json())
            .then(data => setTasks(data))
            .catch(err => console.error('할 일 가져오기 실패:', err));
    }, [projectId]);

    const data = tasks.map(task => ({
        id: String(task.task_number),
        content: task.title,
    }));

    return (
        <div id='colBox'>
            <Column cards={data} />
        </div>
    );
}

export default TodoList;