import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  return (
    <nav>
      <div>
        <Link to="/" style={{fontWeight:700, fontSize:18}}>InterviewPrep</Link>
      </div>
      <div>
        <Link to="/" style={{marginRight:8}}>Questions</Link>
        <Link to="/mock" style={{marginRight:8}}>Mock Test</Link>
        {user ? (
          <>
            <Link to="/add" style={{marginRight:8}}>Add Q</Link>
            <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{marginRight:8}}>Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
