import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import Login from './pages/Login';
import Profile from './pages/Profile';
import OAuthCallback from './pages/OAuthCallback';
import Navbar from './components/Navbar';

export default function App(){
  return (
    <div>
      <Navbar />
      <main style={{padding:20}}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/tasks' element={<Tasks />} />
          <Route path='/login' element={<Login />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/oauth-callback' element={<OAuthCallback />} />
          <Route path='*' element={<div>Page not found</div>} />
        </Routes>
      </main>
    </div>
  );
}
