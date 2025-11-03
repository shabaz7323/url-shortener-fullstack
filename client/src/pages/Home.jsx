import React, { useState } from 'react';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Home({ token }){
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(API + '/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ originalUrl, customCode })
    });
    const data = await res.json();
    if(!res.ok){ setResult({ error: data.message || 'Error' }); return; }
    setResult(data);
  };

  return (
    <div className="card">
      <h3>Create Short Link</h3>
      <form onSubmit={submit}>
        <input placeholder="https://..." value={originalUrl} onChange={e=>setOriginalUrl(e.target.value)} style={{flex:1}} />
        <input placeholder="custom code (optional)" value={customCode} onChange={e=>setCustomCode(e.target.value)} />
        <button type="submit">Shorten</button>
      </form>
      {result && (result.error ? <p style={{color:'red'}}>{result.error}</p> : <p>Short URL: <a href={result.shortUrl} target="_blank" rel="noreferrer">{result.shortUrl}</a></p>)}
    </div>
  )
}
