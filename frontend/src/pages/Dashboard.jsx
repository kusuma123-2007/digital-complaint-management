import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Image as ImageIcon } from 'lucide-react';
import api from '../utils/api';

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await api.get('/complaints');
        setComplaints(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Pending': return 'badge-pending';
      case 'In Progress': return 'badge-progress';
      case 'Resolved': return 'badge-resolved';
      default: return '';
    }
  };

  return (
    <div className="page-container container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>My Complaints</h1>
          <p style={{ color: 'var(--text-muted)' }}>View and track the status of your complaints.</p>
        </div>
        <Link to="/raise-complaint" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={20} /> Raise Complaint
        </Link>
      </div>

      {loading ? (
        <p>Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>You haven't explicitly raised any complaints yet.</p>
          <Link to="/raise-complaint" className="btn btn-primary">Create Your First Complaint</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 grid-cols-2 grid-cols-3">
          {complaints.map(complaint => (
            <div key={complaint._id} className="card">
              {complaint.imageUrl && complaint.imageUrl !== 'no-image.jpg' ? (
                <img src={`http://localhost:5000${complaint.imageUrl}`} alt={complaint.title} className="complaint-image" />
              ) : (
                <div className="complaint-image" style={{ background: 'var(--background)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  <ImageIcon size={48} />
                </div>
              )}
              <div className="complaint-header">
                <h3 className="complaint-title">{complaint.title}</h3>
                <span className={`badge ${getStatusBadgeClass(complaint.status)}`}>{complaint.status}</span>
              </div>
              <p className="complaint-desc">{complaint.description}</p>
              <div className="complaint-meta">
                <span style={{ fontWeight: 500, color: 'var(--primary)' }}>{complaint.category}</span>
                <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
