import '../css/TaskComponent.css';
import { useParams } from "react-router-dom";

function TaskComponent({ componentId, card }) {
    const { projectId } = useParams();

    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;

        try {
            const form = new FormData();
            form.append("status", newStatus);

            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${componentId}/update`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: form
            });

            if (!res.ok) {
                alert("상태 변경 실패");
                return;
            }

            alert(`상태가 '${newStatus}'(으)로 변경되었습니다`);
        } catch (err) {
            console.error("상태 변경 오류:", err);
            alert("서버 오류");
        }
    };

    return (
        <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
                <h4>{card.content}</h4>
                <p>여기에 설명</p>
            </div>

            <select
                className="status-select"
                value={card.status}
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
