import React, { useState } from 'react';
import Modal from 'react-modal';

function Profile({ imageSrc, name, email }) {
    const [isOpen, setIsOpen] = useState(false);
  
    return (
      <div>
        <img id='profile' src={imageSrc} alt='프로필' onClick={() => setIsOpen(true)} />
  
        <Modal
          isOpen={isOpen}
          onRequestClose={() => setIsOpen(false)}
          contentLabel='사용자 정보'
          style={{
            content: {
              width: '20%',
              height: '30%',
              left: '75%'
            },
            overlay: {
              zIndex: 2000
            }
          }}
        >
          <h2>사용자 정보</h2>
          <p>이름: {name}</p>
          <p>이메일: {email}</p>
          <button onClick={() => setIsOpen(false)}>닫기</button>
        </Modal>
      </div>
    );
  }

  export default Profile;