import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import '../css/InviteModal.css';
import api from '../../utils/axios';

function InviteModal({ isOpen, onRequestClose, projectData }) {
    const navigate = useNavigate();

    const [inviteEmail, setInviteEmail] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [members, setMembers] = useState([]); // 팀원은 배열로
    const [apiMessage, setApiMessage] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setInviteEmail('');
            setSelectedRole('');
            setMembers([]);
            setApiMessage('');
        }
    }, [isOpen]);

    // 초대할 이메일
    const handleInviteEmail = (e) => {
        setInviteEmail(e.target.value);
    }

    // 초대할 사람의 역할
    const handleRole = (e) => {
        setSelectedRole(e.target.value);
    }

    // 배열에 팀원 추가
    const handleAddMember = (e) => {
        e.preventDefault();

        if (!inviteEmail.trim() || !selectedRole) {
            alert("이메일과 역할을 모두 입력해줘!");
            return;
        }

        setMembers([...members, { email: inviteEmail.trim(), role: selectedRole }]);

        setInviteEmail('');
        setSelectedRole('');
    };

    const handleRemoveMember = (indexToRemove) => {
        setMembers(members.filter((_, index) => index !== indexToRemove));
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");
        const userInfo = JSON.parse(localStorage.getItem("user_info"));

        if (!token || !userInfo) {
            alert("로그인이 만료되었습니다. 다시 로그인해주세요.");
            navigate("/");
            return;
        }

        const isSelfIncluded = members.some(m => m.email === userInfo.email);

        const projectMembers = isSelfIncluded
            ? members
            : [...members, { email: userInfo.email, role: "admin" }];

        const finalProjectData = {
            name: projectData.name,
            description: projectData.description,
            ownerId: userInfo.email,
            members: projectMembers,
            access: projectData.access
        };

        try {
            const response = await api.post("/api/project/", finalProjectData);

            console.log('프로젝트 생성 성공: ', response.data);
            setApiMessage('프로젝트 생성 성공');
            onRequestClose();
            navigate(`/Home/${response.data.project_id}`);

        } catch (error) {
            console.error('프로젝트 생성 실패: ', error.response?.data || error.message);
            const errorMessage =
                error.response?.data?.error ||
                error.response?.data?.detail ||
                '프로젝트 생성 실패';
            setApiMessage(errorMessage);
            alert(errorMessage);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            contentLabel='팀 초대'
            style={{
                content: {
                    width: '500px',
                    height: '40%',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    padding: '50px'
                },
                overlay: {
                    zIndex: 2000
                }
            }}>
            <h2 id='invite-modalTitle'>팀 초대</h2>
            <form>
                <input type='text' placeholder='이메일 입력' value={inviteEmail} onChange={handleInviteEmail}></input>
                <select value={selectedRole} onChange={(handleRole)}>
                    <option value="" disabled hidden>역할</option>"
                    <option value="admin">관리자</option>
                    <option value="member">구성원</option>
                    <option value="guest">조회자</option>
                </select>
                <button onClick={handleAddMember}>추가</button>
                <button onClick={handleCreateProject}>완료</button>
            </form>

            <div className="member-list">
                <h4>현재 초대된 멤버</h4>
                {members.length === 0 ? (
                    <p>아직 아무도 없음 😢</p>
                ) : (
                    <ul>
                        {members.map((member, index) => (
                            <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>{member.email} ({member.role})</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveMember(index)}
                                    className="remove-member-button"
                                >
                                    &times;
                                </button>


                            </li>
                        ))}
                    </ul>

                )}
            </div>
        </Modal>
    )
}

export default InviteModal;