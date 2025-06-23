import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import '../css/InviteModal.css';

function AddMemberModal({ isOpen, onRequestClose, projectId, existingMembers: initialMembers }) {
    const navigate = useNavigate();

    const [inviteEmail, setInviteEmail] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [existingMembers, setExistingMembers] = useState([]);
    const [members, setMembers] = useState([]);
    const [apiMessage, setApiMessage] = useState('');

    const handleInviteEmail = (e) => setInviteEmail(e.target.value);
    const handleRole = (e) => setSelectedRole(e.target.value);

    useEffect(() => {
    if (isOpen && initialMembers?.length > 0) {
        setExistingMembers(initialMembers);
    }

    if (!isOpen) {
        setMembers([]);
        setApiMessage('');
        setInviteEmail('');
        setSelectedRole('');
    }
}, [isOpen, initialMembers]);


    const handleRemoveMember = (indexToRemove) => {
        setMembers(members.filter((_, index) => index !== indexToRemove));
    };

    const handleAddMember = (e) => {
        e.preventDefault();

        if (!inviteEmail || !selectedRole) {
            setApiMessage('이메일과 역할을 모두 입력하세요.');
            return;
        }

        if (members.some(member => member.email === inviteEmail)) {
            setApiMessage('이미 추가된 이메일입니다.');
            return;
        }

        setMembers([...members, { email: inviteEmail, role: selectedRole }]);
        setInviteEmail('');
        setSelectedRole('');
        setApiMessage('');
    };

    const handleSubmitMembers = async (e) => {
        e.preventDefault();

        const finalProjectData = { members };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/${projectId}/addmember`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalProjectData),
            });

            const data = await response.json();

            if (response.ok) {
                setApiMessage('멤버 추가 성공');
                navigate(`/Home/${projectId}`);
            } else {
                setApiMessage(data.message || '멤버 추가 실패');
            }
        } catch (err) {
            console.error('에러: ', err);
            setApiMessage('서버 오류로 멤버 추가 실패');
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
                    height: '50%',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    padding: '50px',
                },
                overlay: {
                    zIndex: 2000,
                },
            }}
        >
            <h2 id='invite-modalTitle'>팀 초대</h2>
            <form>
                <input type='email' placeholder='이메일 입력' value={inviteEmail} onChange={handleInviteEmail} />
                <select value={selectedRole} onChange={handleRole}>
                    <option value="" disabled hidden>역할</option>
                    <option value="admin">관리자</option>
                    <option value="member">구성원</option>
                    <option value="guest">조회자</option>
                </select>
                <button type='button' onClick={handleAddMember}>추가</button>
                <button type='submit' onClick={handleSubmitMembers}>완료</button>
            </form>

            {members.length > 0 && (
                <div className="member-list">
                    <h4>추가된 멤버</h4>
                    <ul>
                        {members.map((member, idx) => (
                            <li key={idx} className="member-item">
                                <span>{member.email} ({member.role})</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveMember(idx)}
                                    className="remove-member-button"
                                >
                                    &times;
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {existingMembers.length > 0 && (
                <div className="member-list">
                    <h4>기존 멤버</h4>
                    <ul>
                        {existingMembers.map((member, idx) => (
                            <li key={idx} className="member-item">
                                <span>{member.email} ({member.role})</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {apiMessage && <p>{apiMessage}</p>}
        </Modal>
    );
}

export default AddMemberModal;
