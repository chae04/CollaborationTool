import React, { useState } from "react";
import Modal from "react-modal";

function CreateTaskModal({ isOpen, onRequestClose, onCreateSuccess, users = [] }) {
  const [formData, setFormData] = useState({
    title: "",
    assignee_email: "",
    status: "",
    description: "",
    access: "",
    deadline: "",
    tag: "",
  });

  const [file, setFile] = useState(null); // 첨부 파일 상태

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      form.append(key, value);
    });
    if (file) {
      form.append("file", file);
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/task`, {
        method: "POST",
        body: form,
      });

      const data = await response.json();

      if (response.ok) {
        alert("업무 생성 성공!");
        onCreateSuccess(data);
        onRequestClose();
        setFormData({
          title: "",
          assignee_email: "",
          status: "",
          description: "",
          access: "",
          deadline: "",
          tag: "",
        });
        setFile(null); // 파일 초기화
      } else {
        alert(data.error || "업무 생성 실패");
      }
    } catch (error) {
      console.error(error);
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
          height: "65%",
          left: "30%",
          top: "20%",
        },
        overlay: { zIndex: 2000 },
      }}
    >
      <h2>업무 생성</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="스크럼 제목"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />

        <h4>설명</h4>
        <input
          type="text"
          placeholder="설명 입력"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <h4>마감기한</h4>
        <input
          type="date"
          value={formData.deadline}
          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
        />

        <h4>담당자</h4>
        <select
          value={formData.assignee_email}
          onChange={(e) => setFormData({ ...formData, assignee_email: e.target.value })}
        >
          <option value="">담당자 선택</option>
          {users.map((user) => (
            <option key={user.email} value={user.email}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <h4>태그</h4>
        <input
          type="text"
          placeholder="태그 입력"
          value={formData.tag}
          onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
        />

        <h4>파일 첨부</h4>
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
