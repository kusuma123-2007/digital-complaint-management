import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck, LogOut, Home, FileText } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="nav-brand">
          <ShieldCheck size={28} />
          <span>SocietySync</span>
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin" className="nav-link">
                  <Home size={18} /> Admin Dashboard
                </Link>
              ) : (
                <Link to="/dashboard" className="nav-link">
                  <Home size={18} /> My Complaints
                </Link>
              )}
              <span className="badge badge-progress" style={{ marginLeft: '1rem' }}>
                Hi, {user.name.split(' ')[0]}
              </span>
              <button className="btn btn-secondary" style={{ padding: '0.4rem 1rem', marginLeft: '0.5rem' }} onClick={handleLogout}>
                <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
