import React, { useState, useEffect } from 'react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')|| 'null'));

  useEffect(()=> {
    if(token && user){
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [token, user]);

  return (
    <div className="app">
      <header>
        <h1>URL Shortener</h1>
        <div>
          {user ? <button onClick={() => { setToken(null); setUser(null); localStorage.clear(); }}>Logout</button> : null}
        </div>
      </header>
      <main>
        {!user ? <Auth onAuth={(t,u)=>{setToken(t); setUser(u)}} /> : <>
          <Home token={token} />
          <Dashboard token={token} />
        </>}
      </main>
    </div>
  )
}
