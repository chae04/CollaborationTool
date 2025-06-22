import React from 'react';
import Modal from 'react-modal';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './pages/jsx/Login';
import Home from './pages/jsx/Home';
import SignUp from './pages/jsx/SignUp';
import SignUpSuccess from './pages/jsx/SignUpSuccess';
import { UserProvider } from './components/jsx/UserContext';

Modal.setAppElement('#root');

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Home/:projectId" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signupsuccess" element={<SignUpSuccess />} />
          <Route path="/Home/:projectId" element={<Home />} />

        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
