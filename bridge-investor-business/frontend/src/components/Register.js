import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'BusinessPerson', contact:''});
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      alert('Registered');
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input required placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} /><br/>
        <input required type="email" placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} /><br/>
        <input required type="password" placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})} /><br/>
        <input placeholder="Contact" onChange={e=>setForm({...form,contact:e.target.value})} /><br/>
        <select onChange={e=>setForm({...form,role:e.target.value})}>
          <option>BusinessPerson</option>
          <option>Investor</option>
          <option>Banker</option>
          <option>Advisor</option>
        </select><br/>
        <button>Register</button>
      </form>
    </div>
  );
}
