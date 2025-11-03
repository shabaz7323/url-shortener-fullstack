import React, { useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Auth({ onAuth }){
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const url = isLogin ? '/api/auth/login' : '/api/auth/register';
    const res = await fetch(API + url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if(!res.ok){ setMsg(data.message || 'Error'); return; }
    if(isLogin){
      onAuth(data.token, data.user);
    } else {
      setMsg('Registered. Please login.');
      setIsLogin(true);
    }
  };

  return (
    <div className="card">
      <h3>{isLogin ? 'Login' : 'Register'}</h3>
      <form onSubmit={submit}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        <button type="button" onClick={()=>setIsLogin(!isLogin)}>{isLogin ? 'Switch to Register' : 'Switch to Login'}</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  )
}
