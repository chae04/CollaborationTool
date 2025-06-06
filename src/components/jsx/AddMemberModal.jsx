import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import '../css/InviteModal.css';

function AddMemberModal({ isOpen, onRequestClose, projectId }) {
    const navigate = useNavigate();

    const [inviteEmail, setInviteEmail] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [members, setMembers] = useState([]); // 팀원은 배열로
    const [apiMessage, setApiMessage] = useState('');

    // 초대할 이메일
    const handleInviteEmail = (e) => {
        setInviteEmail(e.target.value);
    }

    // 초대할 사람의 역할
    const handleRole = (e) => {
        setSelectedRole(e.target.value);
    }

    // db에서 member목록 가져오기
    useEffect(() => {
        const fetchMembers = async () => {
            if (!isOpen) return; // 모달이 안 열렸으면 리턴

            try {
                const response = await fetch(`${process.env.REACT_APP_API_URL}/api/${projectId}/getmembers`);
                const data = await response.json();

                if (response.ok) {
                    setMembers(data.members); // 서버에서 받아온 멤버 배열로 세팅
                } else {
                    setApiMessage(data.message || '멤버 불러오기 실패');
                }
            } catch (error) {
                console.error('멤버 불러오기 에러: ', error);
                setApiMessage('서버 오류로 멤버 불러오기 실패');
            }
        };

        fetchMembers();
    }, [isOpen, projectId]);

    // 배열에 팀원 추가
    const handleAddMember = (e) => {
        e.preventDefault();

        // 입력검사
        if (!inviteEmail || !selectedRole) {
            setApiMessage('이메일과 역할을 모두 입력하세요.');
            return;
        }
        // 이메일 중복 검사
        if (members.some(member => member.email === inviteEmail)) {
            setApiMessage('이미 추가된 이메일입니다.');
            return;
        }

        setMembers([...members, { email: inviteEmail, role: selectedRole }]);

        // 입력필드 초기회
        setInviteEmail('');
        setSelectedRole('');
        setApiMessage('');

    }

    // 백엔드로 멤버 정보 넘김
    const handleSubmitMembers = async (e) => {
        e.preventDefault();

        // 현재 로그인 한 사용자 아이디 가져와야 함
        const curUserId = 'test';

        const finalProjectData = {
            members: members
        };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/${projectId}/addmember`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(finalProjectData),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('멤버 추가 성공: ', data);
                setApiMessage('멤버 추가 성공');
                navigate(`/Home/${projectId}`);
            }
            else {
                console.log('멤버 추가 실패: ', data);
                setApiMessage(data.message, '멤버 추가 실패');
            }
        }
        catch (err) {
            console.error('에러: ', err);
            setApiMessage('서버 오류로 멤버 추가 실패');
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            contentLabel='팀 초대'
            style={{
                content: {
                    width: '40%',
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
                <input type='email' placeholder='이메일 입력' value={inviteEmail} onChange={handleInviteEmail}></input>
                <select value={selectedRole} onChange={(handleRole)}>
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
                            <li key={idx}>
                                {member.email} ({member.role})
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </Modal>
    )
}

export default AddMemberModal;