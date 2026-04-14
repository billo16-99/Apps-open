import React, { useState } from 'react';
import { insforge } from './insforge';

export default function UploadAdmin() {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    img: '',
    price: '',
    terabox_url: '',
    tags: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Convert string comma separated tags into array
    const tagsArray = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const { error } = await insforge.database
      .from('games')
      .insert([{
        title: formData.title,
        description: formData.description,
        img: formData.img,
        price: formData.price,
        terabox_url: formData.terabox_url,
        tags: tagsArray
      }]);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg(`Successfully uploaded ${formData.title} to the Game Store!`);
      setFormData({
        title: '', description: '', img: '', price: '', terabox_url: '', tags: ''
      });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', color: 'white' }}>Admin Upload Hub</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Add a new Game or App to the database. These details will be fetched and displayed on the main storefront. 
        Downloads will redirect securely to your Terabox URLs.
      </p>

      {errorMsg && <div className="error-message">{errorMsg}</div>}
      {successMsg && <div className="success-message">{successMsg}</div>}

      <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Game Title</label>
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleInputChange} 
              placeholder="e.g. Hogwarts Legacy" 
              required 
            />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Price</label>
            <input 
              name="price" 
              value={formData.price} 
              onChange={handleInputChange} 
              placeholder="e.g. Free or $14.99 USD" 
              required 
            />
          </div>
        </div>

        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Cover Image URL</label>
          <input 
            name="img" 
            value={formData.img} 
            onChange={handleInputChange} 
            placeholder="https://images.unsplash.com/photo-..." 
            required 
          />
        </div>

        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Terabox Download URL</label>
          <input 
            name="terabox_url" 
            value={formData.terabox_url} 
            onChange={handleInputChange} 
            placeholder="https://terabox.com/s/..." 
            required 
          />
        </div>

        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tags (comma separated)</label>
          <input 
            name="tags" 
            value={formData.tags} 
            onChange={handleInputChange} 
            placeholder="RPG, Open World, Multiplayer" 
          />
        </div>

        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Description</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleInputChange} 
            placeholder="Write a short exciting summary of the game..." 
            rows="4"
            required
            style={{ 
              width: '100%', 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              padding: '1rem', 
              borderRadius: '12px', 
              color: 'var(--text-primary)', 
              fontFamily: 'inherit',
              fontSize: '0.95rem',
              resize: 'vertical'
            }}
          ></textarea>
        </div>

        <button type="submit" className="btn-solid" disabled={loading} style={{ background: 'var(--accent-color)', color: 'white' }}>
          {loading ? 'Uploading safely to Database...' : 'Publish to Store'}
        </button>

      </form>
    </div>
  );
}
