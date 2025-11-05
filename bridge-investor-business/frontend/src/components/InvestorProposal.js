import React, { useState } from 'react';
import API from '../api/api';

export default function InvestorProposal(){
  const [form, setForm] = useState({ title:'', amount:0, message:'', targetCategories:[]});
  const token = localStorage.getItem('token');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post('/investor', form, { headers: { Authorization: 'Bearer '+token } });
      alert('Proposal posted');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Post Investor Proposal</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})} /><br/>
        <input type="number" placeholder="Amount" onChange={e=>setForm({...form,amount:parseFloat(e.target.value||0)})} /><br/>
        <input placeholder="Target categories (comma separated)" onChange={e=>setForm({...form,targetCategories:e.target.value.split(',').map(s=>s.trim())})} /><br/>
        <textarea placeholder="Message" onChange={e=>setForm({...form,message:e.target.value})} /><br/>
        <button>Post Proposal</button>
      </form>
    </div>
  );
}
