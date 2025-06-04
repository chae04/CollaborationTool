import React, { useState } from "react";
import '../css/CreateScrumModal.css'
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';

function CreateScrumModal({ isOpen, onRequestClose, status }) {

    const [projectData, setProjectData] = useState({
        name: '',
        description: '',
        access: '',
    });

    const [members, setMembers] = useState([]);  // 이건 추후 처리
    const [apiMessage, setApiMessage] = useState('');
    const navigate = useNavigate();

    const handle = async (e) => {
        e.preventDefault();

        // 현재 로그인 한 사용자 아이디 가져와야 함
        const curUserId = 'test';

        const finalProjectData = {
            name: projectData.name,
            description: projectData.description,
            ownerId: curUserId,
            members: members,
            access: projectData.access
        };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/project`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(finalProjectData),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('프로젝트 생성 성공: ', data);
                setApiMessage('프로젝트 생성 성공');
                navigate('/');
            }
            else {
                console.log('프로젝트 생성 실패: ', data);
                setApiMessage('프로젝트 생성 실패');
            }
        }
        catch (err) {
            console.error('에러: ', err);
            setApiMessage('서버 오류로 프로젝트 생성 실패');
        }
    }

    return (
        <div>
            <Modal
                isOpen={isOpen}
                onRequestClose={onRequestClose}
                contentLabel='스크럼 제목'
                style={{
                    content: {
                        // 나중에 제대로 중앙 맞추기
                        width: '40%',
                        height: '55%',
                        left: '35%',
                        top: '25%'
                    },
                    overlay: {
                        zIndex: 2000
                    }
                }}>
                <h2>{status}</h2>
                <form>
                    <input type="text" placeholder="스크럼 제목"></input>
                    <h4>설명</h4>
                    <input type="text" placeholder="설명 편집"></input>
                    <h4>마감기한</h4>
                    <input type="text" placeholder="마감 기한"></input>
                    <h4>담당자</h4>
                    <input type="text" placeholder="담당자"></input> <br/>
                    <h4>태그</h4>
                    <input type="text" placeholder="태그"></input> <br/>

                    <button onClick={onRequestClose}>등록</button>
                </form>
            </Modal>
        </div>
    )
}

export default CreateScrumModal;