import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:''});
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      alert('Logged in');
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input required type="email" placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} /><br/>
        <input required type="password" placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})} /><br/>
        <button>Login</button>
      </form>
    </div>
  );
}
