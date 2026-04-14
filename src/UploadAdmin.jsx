import React, { useState } from 'react';
import { insforge } from './insforge';

export default function UploadAdmin() {
  const [loading, setLoading] = useState(false);
  const [imgUploading, setImgUploading] = useState(false);
  const [imgPreview, setImgPreview] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [customGroup, setCustomGroup] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const PRESET_GROUPS = ['Free', 'Pro'];

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    img: '',
    price: '',
    terabox_url: '',
    tags: '',
    group: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show local preview immediately
    setImgPreview(URL.createObjectURL(file));
    setImgUploading(true);
    setErrorMsg('');

    const { data, error } = await insforge.storage
      .from('game-covers')
      .uploadAuto(file);

    setImgUploading(false);

    if (error) {
      setErrorMsg('Image upload failed: ' + error.message);
      setImgPreview(null);
      return;
    }

    setFormData((prev) => ({ ...prev, img: data.url }));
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
        tags: tagsArray,
        group: formData.group || null
      }]);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg(`Successfully uploaded ${formData.title} to the Game Store!`);
      setFormData({
        title: '', description: '', img: '', price: '', terabox_url: '', tags: '', group: ''
      });
      setImgPreview(null);
      setCustomGroup('');
      setShowCustom(false);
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

        {/* GROUP / TIER PICKER */}
        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Access Group</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: showCustom ? '0.8rem' : 0 }}>
            {PRESET_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => { setFormData((p) => ({ ...p, group: g })); setShowCustom(false); setCustomGroup(''); }}
                style={{
                  padding: '0.45rem 1.1rem',
                  borderRadius: '999px',
                  border: '1.5px solid',
                  borderColor: formData.group === g ? 'var(--accent-color)' : 'rgba(255,255,255,0.15)',
                  background: formData.group === g ? 'var(--accent-color)' : 'rgba(255,255,255,0.04)',
                  color: formData.group === g ? 'white' : 'rgba(255,255,255,0.6)',
                  fontWeight: formData.group === g ? '700' : '400',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {g === 'Free' ? '🆓' : '⭐'} {g}
              </button>
            ))}
            <button
              type="button"
              onClick={() => { setShowCustom(true); setFormData((p) => ({ ...p, group: customGroup })); }}
              style={{
                padding: '0.45rem 1.1rem',
                borderRadius: '999px',
                border: '1.5px solid',
                borderColor: showCustom ? 'var(--accent-color)' : 'rgba(255,255,255,0.15)',
                background: showCustom ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
                color: showCustom ? 'white' : 'rgba(255,255,255,0.6)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              ✏️ Custom
            </button>
          </div>
          {showCustom && (
            <input
              placeholder="e.g. VIP, Beta, Premium..."
              value={customGroup}
              onChange={(e) => { setCustomGroup(e.target.value); setFormData((p) => ({ ...p, group: e.target.value })); }}
              style={{ marginTop: '0.5rem' }}
            />
          )}
          {formData.group && (
            <p style={{ marginTop: '0.4rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
              Selected: <strong style={{ color: 'var(--accent-color)' }}>{formData.group}</strong>
            </p>
          )}
        </div>

        <div className="input-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Cover Image</label>
          <label
            htmlFor="cover-img-input"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              width: '100%',
              minHeight: imgPreview ? 'auto' : '140px',
              border: '2px dashed rgba(255,255,255,0.15)',
              borderRadius: '12px',
              cursor: 'pointer',
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.03)',
              transition: 'border-color 0.2s'
            }}
          >
            {imgPreview ? (
              <img
                src={imgPreview}
                alt="Cover preview"
                style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '10px' }}
              />
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
                  {imgUploading ? 'Uploading…' : 'Click to upload cover image'}
                </span>
              </>
            )}
            {imgUploading && (
              <span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>Uploading image…</span>
            )}
          </label>
          <input
            id="cover-img-input"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            required={!formData.img}
            style={{ display: 'none' }}
          />
          {formData.img && (
            <p style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', wordBreak: 'break-all' }}>
              ✓ Uploaded
            </p>
          )}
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
