import React, { useState, useEffect } from 'react';
import { ArrowLeft, Download, Star, Tag, Shield, Clock, ExternalLink } from 'lucide-react';

const GROUP_COLORS = {
  Free: { bg: '#16a34a22', border: '#16a34a', text: '#4ade80', icon: '🆓' },
  Pro:  { bg: '#a85f0022', border: '#f59e0b', text: '#fbbf24', icon: '⭐' },
};

function getGroup(g) {
  return GROUP_COLORS[g] || { bg: '#60a5fa22', border: '#60a5fa', text: '#93c5fd', icon: '🎮' };
}

export default function AppDetail({ game, allGames = [], onBack }) {
  const [countdown, setCountdown] = useState(null);
  const [ready, setReady] = useState(false);
  const related = allGames.filter((g) => g.id !== game.id).slice(0, 4);
  const grp = getGroup(game.group);

  const handleGetApp = () => {
    setCountdown(5);
    setReady(false);
  };

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) { setReady(true); return; }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <div style={{ minHeight: '100%', overflowY: 'auto', padding: '0 0 4rem' }}>

      {/* HERO */}
      <div style={{
        position: 'relative', width: '100%', height: '280px', overflow: 'hidden',
        borderRadius: '0 0 24px 24px'
      }}>
        <img
          src={game.img}
          alt={game.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.55)' }}
        />
        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            position: 'absolute', top: '1rem', left: '1rem',
            background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)', color: 'white', borderRadius: '999px',
            padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.4rem',
            cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600'
          }}
        >
          <ArrowLeft size={14} /> Back
        </button>

        {/* Group badge */}
        {game.group && (
          <span style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: grp.bg, border: `1px solid ${grp.border}`,
            color: grp.text, borderRadius: '999px',
            padding: '0.35rem 0.9rem', fontSize: '0.8rem', fontWeight: '700',
            backdropFilter: 'blur(8px)'
          }}>
            {grp.icon} {game.group}
          </span>
        )}

        {/* Title overlay */}
        <div style={{
          position: 'absolute', bottom: '1.2rem', left: '1.4rem', right: '1.4rem'
        }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: '800', color: 'white', textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}>
            {game.title}
          </h1>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', fontWeight: '600' }}>
            {game.price}
          </span>
        </div>
      </div>

      {/* BODY */}
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '1.5rem 1.2rem' }}>

        {/* STATS ROW */}
        <div style={{
          display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.6rem'
        }}>
          {[
            { icon: <Star size={14} />, label: '4.8 Rating' },
            { icon: <Download size={14} />, label: '10K+ Downloads' },
            { icon: <Shield size={14} />, label: 'Verified Safe' },
            { icon: <Clock size={14} />, label: 'Updated recently' },
          ].map(({ icon, label }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '999px', padding: '0.4rem 0.85rem',
              fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)'
            }}>
              {icon} {label}
            </div>
          ))}
        </div>

        {/* DESCRIPTION */}
        {game.description && (
          <div style={{ marginBottom: '1.6rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>About this app</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', fontSize: '0.92rem', margin: 0 }}>
              {game.description}
            </p>
          </div>
        )}

        {/* TAGS */}
        {game.tags?.length > 0 && (
          <div style={{ marginBottom: '1.8rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'white', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Tag size={14} /> Tags
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {game.tags.map((t) => (
                <span key={t} style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '6px', padding: '0.3rem 0.7rem',
                  fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)'
                }}>{t}</span>
              ))}
            </div>
          </div>
        )}

        {/* DOWNLOAD SECTION */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(211,47,47,0.12), rgba(30,20,20,0.5))',
          border: '1px solid rgba(211,47,47,0.25)',
          borderRadius: '18px', padding: '1.5rem', marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', marginBottom: '1rem', margin: '0 0 1rem' }}>
            🔒 Download is hosted securely via Terabox. Click below to start.
          </p>

          {countdown === null && (
            <button
              onClick={handleGetApp}
              style={{
                background: 'var(--accent-color)', color: 'white',
                border: 'none', borderRadius: '12px',
                padding: '0.85rem 2rem', fontSize: '1rem',
                fontWeight: '800', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                boxShadow: '0 4px 24px rgba(211,47,47,0.45)',
                transition: 'transform 0.15s, box-shadow 0.15s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <Download size={18} /> Get App — {game.price}
            </button>
          )}

          {countdown !== null && !ready && (
            <div>
              <div style={{
                width: '72px', height: '72px', borderRadius: '50%',
                border: '4px solid rgba(255,255,255,0.1)',
                borderTop: '4px solid var(--accent-color)',
                margin: '0 auto 0.8rem',
                animation: 'spin 1s linear infinite'
              }} />
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', margin: '0 0 0.3rem' }}>
                Preparing your download…
              </p>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>{countdown}</span>
            </div>
          )}

          {ready && (
            <div>
              <p style={{ color: '#4ade80', fontWeight: '700', fontSize: '0.9rem', marginBottom: '1rem' }}>
                ✅ Your download is ready!
              </p>
              <a
                href={game.terabox_url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  background: '#16a34a', color: 'white',
                  borderRadius: '12px', padding: '0.85rem 2rem',
                  fontSize: '1rem', fontWeight: '800',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(22,163,74,0.4)',
                  transition: 'transform 0.15s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <ExternalLink size={16} /> Download Now
              </a>
            </div>
          )}
        </div>

        {/* RELATED APPS */}
        {related.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'white', marginBottom: '0.9rem' }}>
              You might also like
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.8rem' }}>
              {related.map((r) => (
                <div
                  key={r.id}
                  style={{
                    borderRadius: '12px', overflow: 'hidden', cursor: 'pointer',
                    border: '1px solid rgba(255,255,255,0.07)',
                    background: 'rgba(255,255,255,0.03)',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                  onClick={() => { window.scrollTo(0, 0); onBack(r); }}
                >
                  <img src={r.img} alt={r.title} style={{ width: '100%', height: '90px', objectFit: 'cover' }} />
                  <div style={{ padding: '0.5rem 0.6rem' }}>
                    <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '600', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</p>
                    <p style={{ margin: 0, fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>{r.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
