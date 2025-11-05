import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')||'null'));
  const [ideas, setIdeas] = useState([]);
  const [proposals, setProposals] = useState([]);

  useEffect(()=> {
    const fetch = async () => {
      try {
        const resIdeas = await API.get('/business');
        setIdeas(resIdeas.data);
        const resProp = await API.get('/investor');
        setProposals(resProp.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  },[]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome {user?.name} ({user?.role})</p>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <h3>Business Ideas</h3>
          <Link to="/post-idea">Post Idea</Link> | <Link to="/ideas">View All</Link>
          <ul>
            {ideas.map(i=>(
              <li key={i._id}><strong>{i.title}</strong> - {i.category} - by {i.author?.name}</li>
            ))}
          </ul>
        </div>
        <div style={{flex:1}}>
          <h3>Investor Proposals</h3>
          <Link to="/investor-proposal">Post Proposal</Link>
          <ul>
            {proposals.map(p=>(
              <li key={p._id}><strong>{p.title}</strong> - ₹{p.amount} - by {p.investor?.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
