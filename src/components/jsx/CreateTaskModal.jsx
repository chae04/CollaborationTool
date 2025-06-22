import React, { useState } from "react";
import Modal from "react-modal";
import '../css/CreateTaskModal.css';
import { useParams } from "react-router-dom";

function CreateTaskModal({ isOpen, onRequestClose, onCreateSuccess, users = [] }) {
  const [formData, setFormData] = useState({
    title: "",
    assignee_email: "",
    description: "",
    access: "private",
    deadline: "",
    tag: "",
  });

  const [file, setFile] = useState(null);
  const { projectId } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 필수 항목 체크
    const requiredFields = ['title', 'description', 'deadline', 'assignee_email', 'tag', 'access'];
    const emptyField = requiredFields.find(field => !formData[field] || formData[field].trim() === "");

    if (emptyField) {
      alert(`"${emptyField}" 항목을 모두 입력해주세요.`);
      return;
    }

    const form = new FormData();

    const tagArray = formData.tag
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
    form.append("tags", JSON.stringify(tagArray));

    // 나머지 항목 추가
    form.append("title", formData.title);
    form.append("description", formData.description);
    form.append("assignee_email", formData.assignee_email);
    form.append("due_date", formData.deadline);
    form.append("access", formData.access);

    if (file) {
      form.append("files", file);
    }
    console.log("폼 데이터:", Object.fromEntries(form.entries()));
    console.log("사용자 목록", users);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/projects/${projectId}/tasks/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: form,
      });

      const text = await response.text();

      try {
        const data = JSON.parse(text);

        if (!response.ok) {
          console.warn("서버에서 받은 상태:", response.status);
          console.warn("응답 본문:", text);
          alert("업무 생성 실패: 서버 에러");
        }
        else {
          alert("업무 생성 성공!");
          onCreateSuccess(data);
          onRequestClose();

          // 초기화
          setFormData({
            title: "",
            assignee_email: "",
            description: "",
            access: "private",
            deadline: "",
            tag: "",
          });
          setFile(null);
        }
      } catch (err) {
        // ✅ 불필요한 HTML 출력 제거
        console.warn("서버 응답이 JSON이 아님"); // 간단한 로그만 남김
        alert("서버 응답이 올바르지 않습니다.");
      }


    } catch (err) {
      console.error("업무 생성 중 오류:", err);
      alert("서버 오류 발생");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="업무 생성"
      style={{
        content: {
          width: "40%",
          height: "70%",
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          padding: '50px'
        },
        overlay: { zIndex: 2000 },
      }}
    >
      <h2 id='task-modalTitle'>업무 생성</h2>

      <form id='createTaskForm' onSubmit={handleSubmit}>
        <h4>제목</h4>
        <input
          type="text"
          placeholder="스크럼 제목"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />

        <h4 id="explanation">설명</h4>
        <input
          type="text"
          placeholder="설명 입력"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <h4 id="deadline">마감기한</h4>
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={formData.deadline}
          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
        />

        <h4 id="manager">담당자</h4>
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

        <h4 id="tag">태그 (쉼표로 구분)</h4>
        <input
          type="text"
          placeholder="예: apple,banana"
          value={formData.tag}
          onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
        />

        <h4 id="attach">파일 첨부</h4>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">생성 완료</button>
      </form>
    </Modal>
  );
}

export default CreateTaskModal;
