import React, { useState } from 'react';
import API from '../api/api';

export default function PostIdea(){
  const [form, setForm] = useState({ title:'', description:'', category:'', fundingNeeded:0, contact:''});
  const token = localStorage.getItem('token');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post('/business', form, { headers: { Authorization: 'Bearer '+token } });
      alert('Idea posted');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Post Business Idea</h2>
      <form onSubmit={handleSubmit}>
        <input required placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})} /><br/>
        <textarea placeholder="Description" onChange={e=>setForm({...form,description:e.target.value})} /><br/>
        <input placeholder="Category" onChange={e=>setForm({...form,category:e.target.value})} /><br/>
        <input type="number" placeholder="Funding Needed" onChange={e=>setForm({...form,fundingNeeded:parseFloat(e.target.value||0)})} /><br/>
        <input placeholder="Contact" onChange={e=>setForm({...form,contact:e.target.value})} /><br/>
        <button>Post Idea</button>
      </form>
    </div>
  );
}
