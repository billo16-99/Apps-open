import React, { useState } from 'react';
import { User, Palette, Shield, Bell, LogOut, Save, Camera, ChevronRight } from 'lucide-react';
import { insforge } from './insforge';

const ACCENT_OPTIONS = [
  { label: 'Red',    value: '#d32f2f' },
  { label: 'Blue',   value: '#1976d2' },
  { label: 'Green',  value: '#388e3c' },
  { label: 'Purple', value: '#7b1fa2' },
  { label: 'Orange', value: '#f57c00' },
  { label: 'Teal',   value: '#0097a7' },
];

export default function SettingsPage({ currentUser, onSignOut }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [displayName, setDisplayName] = useState(currentUser?.name || currentUser?.email?.split('@')[0] || '');
  const [saved, setSaved] = useState(false);
  const [accent, setAccent] = useState(
    getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#d32f2f'
  );

  const email = currentUser?.email || '—';
  const avatar = currentUser?.avatar_url || `https://i.pravatar.cc/150?u=${email}`;

  const handleSaveProfile = () => {
    // Save display name to CSS var as a demo — in production save to DB
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const applyAccent = (color) => {
    setAccent(color);
    document.documentElement.style.setProperty('--accent-color', color);
  };

  const tabs = [
    { id: 'profile',    icon: <User size={16} />,    label: 'Profile' },
    { id: 'appearance', icon: <Palette size={16} />,  label: 'Appearance' },
    { id: 'security',   icon: <Shield size={16} />,   label: 'Security' },
    { id: 'notifications', icon: <Bell size={16} />,  label: 'Notifications' },
  ];

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: '860px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'white', marginBottom: '0.3rem' }}>Settings</h1>
      <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2rem', fontSize: '0.9rem' }}>
        Manage your account, appearance, and preferences.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>

        {/* TABS */}
        <nav style={{
          display: 'flex', flexDirection: 'column', gap: '0.3rem',
          minWidth: '180px', flexShrink: 0
        }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.6rem',
                padding: '0.65rem 1rem', borderRadius: '10px',
                border: 'none', cursor: 'pointer', textAlign: 'left',
                fontSize: '0.88rem', fontWeight: activeTab === t.id ? '700' : '400',
                background: activeTab === t.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: activeTab === t.id ? 'white' : 'rgba(255,255,255,0.45)',
                borderLeft: activeTab === t.id ? '3px solid var(--accent-color)' : '3px solid transparent',
                transition: 'all 0.18s'
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}

          <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0.6rem 0' }} />

          <button
            onClick={onSignOut}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.6rem',
              padding: '0.65rem 1rem', borderRadius: '10px',
              border: 'none', cursor: 'pointer', textAlign: 'left',
              fontSize: '0.88rem', fontWeight: '500',
              background: 'transparent', color: '#f87171',
              transition: 'background 0.18s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(248,113,113,0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </nav>

        {/* PANEL */}
        <div style={{
          flex: 1, minWidth: '280px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '18px', padding: '1.8rem'
        }}>

          {/* ── PROFILE ── */}
          {activeTab === 'profile' && (
            <div>
              <h2 style={sectionTitle}>Profile</h2>

              {/* Avatar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.8rem' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={avatar}
                    alt="Avatar"
                    style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.12)' }}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    background: 'var(--accent-color)', borderRadius: '50%',
                    width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <Camera size={11} color="white" />
                  </div>
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', color: 'white', fontSize: '1rem' }}>{displayName || email}</p>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{email}</p>
                </div>
              </div>

              {/* Fields */}
              <label style={fieldLabel}>Display Name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                style={{ ...fieldInput, marginBottom: '1rem' }}
              />

              <label style={fieldLabel}>Email</label>
              <input
                value={email}
                disabled
                style={{ ...fieldInput, opacity: 0.4, marginBottom: '1.5rem', cursor: 'not-allowed' }}
              />

              <button onClick={handleSaveProfile} style={saveBtn}>
                <Save size={14} /> {saved ? 'Saved ✓' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* ── APPEARANCE ── */}
          {activeTab === 'appearance' && (
            <div>
              <h2 style={sectionTitle}>Appearance</h2>
              <label style={fieldLabel}>Accent Colour</label>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1rem' }}>
                Changes buttons and highlights across the whole app.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginBottom: '1.8rem' }}>
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => applyAccent(opt.value)}
                    title={opt.label}
                    style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: opt.value, border: accent === opt.value ? '3px solid white' : '3px solid transparent',
                      cursor: 'pointer', outline: accent === opt.value ? `3px solid ${opt.value}` : 'none',
                      outlineOffset: '2px', transition: 'all 0.18s'
                    }}
                  />
                ))}
              </div>

              <label style={fieldLabel}>Current accent</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginTop: '0.4rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: accent }} />
                <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace', fontSize: '0.9rem' }}>{accent}</span>
              </div>
            </div>
          )}

          {/* ── SECURITY ── */}
          {activeTab === 'security' && (
            <div>
              <h2 style={sectionTitle}>Security</h2>

              {[
                { label: 'Change Password', desc: 'Update your account password', icon: '🔑' },
                { label: 'Two-Factor Auth', desc: 'Add an extra layer of protection', icon: '🛡️' },
                { label: 'Active Sessions', desc: 'View and manage logged-in devices', icon: '📱' },
                { label: 'Delete Account', desc: 'Permanently remove your account', icon: '🗑️', danger: true },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1rem', borderRadius: '12px', marginBottom: '0.6rem',
                    background: 'rgba(255,255,255,0.04)', border: `1px solid ${row.danger ? 'rgba(248,113,113,0.2)' : 'rgba(255,255,255,0.07)'}`,
                    cursor: 'pointer', transition: 'background 0.18s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>{row.icon}</span>
                    <div>
                      <p style={{ margin: 0, fontWeight: '600', color: row.danger ? '#f87171' : 'white', fontSize: '0.9rem' }}>{row.label}</p>
                      <p style={{ margin: 0, color: 'rgba(255,255,255,0.38)', fontSize: '0.78rem' }}>{row.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} color="rgba(255,255,255,0.25)" />
                </div>
              ))}
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === 'notifications' && (
            <div>
              <h2 style={sectionTitle}>Notifications</h2>
              {[
                { label: 'New app uploads', desc: 'Get notified when a new app is added', key: 'new_app' },
                { label: 'Download ready', desc: 'Alert when your download link is prepared', key: 'dl_ready' },
                { label: 'Store updates', desc: 'Deals, discounts and featured content', key: 'store' },
                { label: 'Security alerts', desc: 'Sign-in from new devices', key: 'security' },
              ].map((row) => (
                <Toggle key={row.key} label={row.label} desc={row.desc} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// ── Small toggle sub-component ──
function Toggle({ label, desc }) {
  const [on, setOn] = useState(true);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.9rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)'
    }}>
      <div>
        <p style={{ margin: 0, fontWeight: '600', color: 'white', fontSize: '0.88rem' }}>{label}</p>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.38)', fontSize: '0.78rem' }}>{desc}</p>
      </div>
      <div
        onClick={() => setOn(!on)}
        style={{
          width: '44px', height: '24px', borderRadius: '999px',
          background: on ? 'var(--accent-color)' : 'rgba(255,255,255,0.12)',
          position: 'relative', cursor: 'pointer', flexShrink: 0,
          transition: 'background 0.2s'
        }}
      >
        <div style={{
          position: 'absolute', top: '3px',
          left: on ? '22px' : '3px',
          width: '18px', height: '18px', borderRadius: '50%', background: 'white',
          transition: 'left 0.2s'
        }} />
      </div>
    </div>
  );
}

// ── Shared styles ──
const sectionTitle = {
  fontSize: '1.1rem', fontWeight: '800', color: 'white',
  marginBottom: '1.4rem', marginTop: 0
};

const fieldLabel = {
  display: 'block', marginBottom: '0.4rem',
  color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem', fontWeight: '600'
};

const fieldInput = {
  width: '100%', background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  padding: '0.75rem 1rem', borderRadius: '10px',
  color: 'white', fontFamily: 'inherit', fontSize: '0.92rem',
  boxSizing: 'border-box'
};

const saveBtn = {
  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
  background: 'var(--accent-color)', color: 'white',
  border: 'none', borderRadius: '10px',
  padding: '0.7rem 1.4rem', fontWeight: '700',
  fontSize: '0.88rem', cursor: 'pointer'
};
