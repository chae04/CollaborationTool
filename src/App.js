import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Login from './pages/jsx/Login';
import Home from './pages/jsx/Home';
import SignUp from './pages/jsx/SignUp';
import SignUpSuccess from "./pages/jsx/SignUpSuccess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Home/:projectId" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signupsuccess" element={<SignUpSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;