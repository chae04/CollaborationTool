import '../css/TaskComponent.css';
import { useParams } from "react-router-dom";

function TaskComponent({ componentId, card, onStatusUpdate }) {
    const { projectId } = useParams();
    const token = localStorage.getItem("token");

    const updateTaskStatus = async (taskNumber, newStatus) => {
        if (!token) {
            alert("로그인이 필요합니다.");
            return;
        }

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${taskNumber}/update/`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: newStatus
                })
            });

            const contentType = res.headers.get("content-type");

            // JSON 아닌 응답이면 텍스트 출력
            if (!contentType || !contentType.includes("application/json")) {
                const rawText = await res.text();
                console.error("서버 응답이 JSON 아님");
                alert("서버 오류: JSON 아닌 응답을 받았습니다.");
                return;
            }

            const data = await res.json();

            if (!res.ok) {
                console.error('업데이트 실패:', data);
                alert(data.error || '업데이트 실패');
            }
            else {
                console.log('업데이트 성공:', data.message);
                onStatusUpdate && onStatusUpdate();
            }


        } catch (err) {
            console.error('요청 자체가 실패함:', err);
            alert('서버 통신 오류가 발생했습니다.');
        }
    };

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        updateTaskStatus(card.id, newStatus);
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
                value={card.status || "To Do"}
                onChange={handleStatusChange}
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
