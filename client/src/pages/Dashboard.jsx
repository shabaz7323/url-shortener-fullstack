import React, { useEffect, useState } from 'react';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Dashboard({ token }){
  const [urls, setUrls] = useState([]);

  const load = async () => {
    const res = await fetch(API + '/api/user/urls', { headers: { Authorization: 'Bearer ' + token }});
    if(!res.ok) return;
    const data = await res.json();
    setUrls(data);
  };

  useEffect(()=>{ load(); }, []);

  return (
    <div className="card">
      <h3>Your Links</h3>
      {urls.length===0 ? <p>No links yet</p> :
        <table>
          <thead><tr><th>Short</th><th>Original</th><th>Clicks</th><th>Created</th></tr></thead>
          <tbody>
            {urls.map(u=>(
              <tr key={u.shortId}>
                <td><a href={u.shortId ? (window.location.origin + '/' + u.shortId) : '#'} target="_blank" rel="noreferrer">{u.shortId}</a></td>
                <td><a href={u.originalUrl} target="_blank" rel="noreferrer">{u.originalUrl}</a></td>
                <td>{u.clicks}</td>
                <td>{new Date(u.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  )
}
