import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const RaiseComplaint = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Maintenance');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    if (image) {
      formData.append('image', image);
    }

    try {
      await api.post('/complaints', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error raising complaint');
      setLoading(false);
    }
  };

  return (
    <div className="page-container container">
      <div className="form-container glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div className="form-header">
          <h2>Raise a Complaint</h2>
          <p>Provide details about the issue you are facing</p>
        </div>
        
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center', backgroundColor: '#FEE2E2', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="title">Complaint Title</label>
            <input 
              type="text" 
              id="title" 
              className="input-field" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
              placeholder="e.g. Broken elevator in Block A"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="category">Category</label>
            <select 
              id="category" 
              className="input-field" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Maintenance">Maintenance</option>
              <option value="Security">Security</option>
              <option value="Cleanliness">Cleanliness</option>
              <option value="Noise">Noise</option>
              <option value="Parking">Parking</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div className="input-group">
            <label htmlFor="description">Description</label>
            <textarea 
              id="description" 
              className="input-field" 
              rows="5"
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              required
              placeholder="Provide more details about the issue..."
              style={{ resize: 'vertical' }}
            ></textarea>
          </div>
          
          <div className="input-group">
            <label htmlFor="image">Upload Image (optional)</label>
            <input 
              type="file" 
              id="image" 
              className="input-field" 
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RaiseComplaint;
