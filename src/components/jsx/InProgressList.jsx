import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Column from './Column.jsx';

function InProgressList({ refreshTrigger, setTaskRefreshFlag }) {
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
        const filtered = data.tasks.filter(task => task.status === 'In Progress');
        setTasks(filtered);
        setMembers(data.members);
      })
      .catch(err => console.error('진행 중 업무 가져오기 실패:', err));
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
        <p style={{ textAlign: 'center', marginTop: '20px' }}>진행 중인 일이 없습니다.</p>
      ) : (
        <Column
          cards={data}
          title="in_progress"
          members={members}
          onStatusUpdate={() => setTaskRefreshFlag(prev => !prev)}
        />

      )}
    </div>
  );
}

export default InProgressList;
