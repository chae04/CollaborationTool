import React, { useState } from 'react';
import Modal from 'react-modal';
import '../css/InviteModal.css';

function InviteModal({isOpen, onRequestClose}) {
    const [selectedRole, setSelectedRole] = useState('');

    const handleChange = (e) => {
        setSelectedRole(e.target.value);
    }

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            contentLabel='팀 초대'
            style={{
                content: {
                    // 나중에 제대로 중앙 맞추기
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
                <input type='text' placeholder='이메일 입력'></input>
                <select value={selectedRole} onChange={(handleChange)}>
                    <option value="" disabled hidden>역할</option>"
                    <option value="admin">관리자</option>
                    <option value="member">구성원</option>
                    <option value="viewer">조회자</option>
                </select>
                <button onClick={onRequestClose}>닫기</button>
            </form>
        </Modal>
    )
}

export default InviteModal;