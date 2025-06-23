import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import '../css/UpdateTaskModal.css';
import { useParams } from "react-router-dom";

function UpdateTaskModal({ isOpen, onRequestClose, onUpdateSuccess, task = {}, users = [] }) {
  const { projectId } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    assignee_email: "",
    status: "",
    description: "",
    due_date: "",
    tags: "",
  });

  const [file, setFile] = useState(null);
  const [selectedFileIdsToDelete, setSelectedFileIdsToDelete] = useState([]); // 파일 삭제용

  useEffect(() => {
    console.log("task 내용 확인:", task);

    if (!isOpen || !task || Object.keys(task).length === 0) return;

    setFormData({
      title: task.title || "",
      assignee_email: task.assignee || "",
      status: task.status || "",
      description: task.description || "",
      due_date: task.due_date?.substring(0, 10) || "",
      tags: task.tags || "",
    });
  }, [isOpen, task, users]);



  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();

    // 폼 데이터
    Object.entries(formData).forEach(([key, value]) => {
      form.append(key, value);
    });

    for (let pair of form.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    // 삭제할 파일들
    selectedFileIdsToDelete.forEach((id) => {
      form.append("delete_files", id);
    });

    if (file) {
      form.append("files", file);
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/${task.task_number}/update/`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: form,
      });

      if (!response.ok) {
        const text = await response.text();
        alert("업무 수정 실패");
        return;
      }
      const data = await response.json();

      if (response.ok) {
        alert("업무 수정 성공!");
        onUpdateSuccess(data);
        onRequestClose();
        setFile(null);
        setSelectedFileIdsToDelete([]);
      } else {
        alert(data.error || "업무 수정 실패");
      }
    } catch (error) {
      console.error("업무 수정 오류:", error);
      alert("서버 오류 발생");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="업무 수정"
      style={{
        content: {
          width: "40%",
          height: "70%",
          left: "50%",
          top: "50%",
          transform: 'translate(-50%, -50%)',
          padding: '50px'
        },
        overlay: { zIndex: 2000 },
      }}
    >
      <h2 id="task-updateTitle">업무 수정</h2>
      <form onSubmit={handleSubmit}>
        <h4>제목</h4>
        <input
          type="text"
          placeholder="스크럼 제목"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />

        <h4 id="explanationUpdate">설명</h4>
        <input
          type="text"
          placeholder="설명 입력"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <h4 id="deadlineUpdate">마감기한</h4>
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={formData.due_date}
          onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
        />

        <h4 id="managerUpdate">담당자</h4>
        <select
          value={formData.assignee_email}
          onChange={(e) => setFormData({ ...formData, assignee_email: e.target.value })}
        >
          <option value="">담당자 선택</option>
          {users.map((user, index) => (
            <option key={user.email || index} value={user.email}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <h4 id="tagUpdate">태그 (쉼표로 구분)</h4>
        <input
          type="text"
          placeholder="예: apple,banana"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        />

        <h4 id="attachUpdate">파일 첨부</h4>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">수정 완료</button>
      </form>
    </Modal>
  );
}

export default UpdateTaskModal;
