import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PostIdea from './components/PostIdea';
import ViewIdeas from './components/ViewIdeas';
import InvestorProposal from './components/InvestorProposal';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{padding:10, borderBottom:'1px solid #ddd'}}>
        <Link to="/">Login</Link> | <Link to="/register">Register</Link> | <Link to="/dashboard">Dashboard</Link>
      </nav>
      <div style={{padding:20}}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/post-idea" element={<PostIdea />} />
          <Route path="/ideas" element={<ViewIdeas />} />
          <Route path="/investor-proposal" element={<InvestorProposal />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
