import '../css/TaskComponent.css';
import { useParams } from "react-router-dom";

function TaskComponent({ componentId, card }) {
    const { projectId } = useParams();
    const token = localStorage.getItem("token");
    console.log("card 정보:", card);

    const updateTaskStatus = async (taskNumber, newStatus) => {
        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${card.id}/update/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: newStatus
                })
            });

            const data = await res.json();

            if (!res.ok) {
                console.error('업데이트 실패:', data);
                alert(data.error || '업데이트 실패');
            } else {
                console.log('업데이트 성공:', data.message);
            }

        } catch (err) {
            console.error('업데이트 요청 오류:', err);
            alert('서버 오류');
        }
    };

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        updateTaskStatus(card.task_number, newStatus);
    };

    return (
        <div
            className="card"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
            <div>
                <h4>{card.content}</h4>
                <p>{card.description || "여기에 설명"}</p>
            </div>

            <select
                className="status-select"
                value={card.status}
                onChange={(e) => updateTaskStatus(projectId, card.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
            >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
            </select>
        </div>
    );
}

export default TaskComponent;
