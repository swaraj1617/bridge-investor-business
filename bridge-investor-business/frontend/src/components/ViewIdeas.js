import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function ViewIdeas(){
  const [ideas, setIdeas] = useState([]);
  useEffect(()=> {
    API.get('/business').then(res=>setIdeas(res.data)).catch(console.error);
  },[]);
  return (
    <div>
      <h2>All Business Ideas</h2>
      <ul>
        {ideas.map(i=>(
          <li key={i._id}>
            <h4>{i.title} ({i.category})</h4>
            <p>{i.description}</p>
            <small>By: {i.author?.name} ({i.author?.email})</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
