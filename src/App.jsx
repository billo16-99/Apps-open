import React, { useState, useEffect } from 'react';
import {
  Search, Bell, ChevronDown, MonitorPlay,
  Library, Users, MessageSquare, Settings, HelpCircle,
  Plus, Upload, ChevronRight
} from 'lucide-react';
import { insforge } from './insforge';
import Login from './Login';
import UploadAdmin from './UploadAdmin';
import AppDetail from './AppDetail';
import SettingsPage from './SettingsPage';
import './App.css';

function App() {
  const [session, setSession] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('store');
  const [dbGames, setDbGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);

  useEffect(() => {
    insforge.auth.getCurrentUser()
      .then((res) => {
        const user = res?.data?.user;
        setSession(user ? true : false);
        setCurrentUser(user || null);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Auth init error:", err);
        setLoading(false);
      });

    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const { data, error } = await insforge.database.from('games').select('*').order('created_at', { ascending: false });
      if (data) setDbGames(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLoginSuccess = (user) => {
    setSession(true);
    setCurrentUser(user);
  };

  const handleSignOut = async () => {
    await insforge.auth.signOut();
  };

  const isAdmin = currentUser?.email === 'esselabdul@gmail.com';

  const sidebarItems = [
    { icon: <MonitorPlay size={18} />, label: 'Game store', view: 'store' },
    { icon: <Library size={18} />, label: 'Library', view: 'library' },
    { icon: <Users size={18} />, label: 'Community', view: 'community' },
    ...(isAdmin ? [{ icon: <Upload size={18} />, label: 'Upload Hub', view: 'upload' }] : []),
  ];

  const bottomSidebarItems = [
    { icon: <Settings size={18} />, label: 'Settings', view: 'settings' },
    { icon: <HelpCircle size={18} />, label: 'Help', view: 'help' },
  ];



  if (loading) {
    return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#120e0f', color: 'white' }}>Loading...</div>;
  }

  if (!session) {
    return <Login onLogin={handleLoginSuccess} />;
  }

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="logo-container">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.5 13C14.67 13 14 12.33 14 11.5C14 10.67 14.67 10 15.5 10C16.33 10 17 10.67 17 11.5C17 12.33 16.33 13 15.5 13ZM12 17L8.5 13V12L10.5 12V10L14.5 14L12 17Z" />
            </svg>
            STEAM
          </div>

          <div className="menu-group">
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className={`menu-item ${currentView === item.view ? 'active' : ''}`}
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => setCurrentView(item.view)}
              >
                {currentView === item.view && <div className="active-indicator"></div>}
                <div style={{ marginLeft: currentView === item.view ? '16px' : '0' }}>{item.icon}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="menu-bottom">
          <div className="menu-group">
            {bottomSidebarItems.map((item, index) => (
              <div
                key={index}
                className={`menu-item ${currentView === item.view ? 'active' : ''}`}
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => { setCurrentView(item.view); setSelectedGame(null); }}
              >
                {currentView === item.view && <div className="active-indicator"></div>}
                <div style={{ marginLeft: currentView === item.view ? '16px' : '0' }}>{item.icon}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="friend-group-btn">
            Friend chat<br />and Group
            <Plus size={16} />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT ZONE */}
      <main className="main-content">

        {/* TOP NAV */}
        <nav className="top-nav">
          <div className="search-container">
            <Search size={16} color="var(--text-secondary)" />
            <input type="text" placeholder="Search" />
          </div>

          <div className="nav-actions">
            <button className="icon-btn mobile-hidden">
              <Bell size={20} />
              <div className="notification-dot"></div>
            </button>
            <button className="icon-btn" onClick={handleSignOut} title="Sign Out">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
            <div
              className="user-profile"
              style={{ cursor: 'pointer' }}
              onClick={() => { setCurrentView('settings'); setSelectedGame(null); }}
              title="Open Settings"
            >
              <img src={currentUser?.avatar_url || `https://i.pravatar.cc/150?u=${currentUser?.email}`} alt="Profile" className="user-avatar" />
              <span className="user-name">{currentUser?.name || currentUser?.email?.split('@')[0] || 'User'}</span>
              <ChevronDown size={14} color="var(--text-secondary)" />
            </div>
          </div>
        </nav>

        {/* CONDITIONAL VIEW RENDERING */}
        {currentView === 'upload' && isAdmin ? (
          <UploadAdmin />
        ) : currentView === 'settings' ? (
          <SettingsPage currentUser={currentUser} onSignOut={handleSignOut} />
        ) : selectedGame ? (
          <AppDetail
            game={selectedGame}
            allGames={dbGames}
            onBack={(relatedGame) => {
              if (relatedGame && relatedGame.id) {
                setSelectedGame(relatedGame);
              } else {
                setSelectedGame(null);
              }
            }}
          />
        ) : (
          <>


            {/* MOBILE OFFERS HEADER */}
            <div className="mobile-section-header">
              <span>Special offers</span>
              <ChevronRight size={18} />
            </div>

            {/* SPECIAL OFFERS GRID */}
            <section className="offers-section">
              <div className="offers-header desktop-only">
                <h3 className="offers-title">Pro Free App</h3>
                <span className="learn-more">Learn more</span>
              </div>

              <div className="offers-grid">
                {dbGames.length > 0 ? dbGames.map((game) => (
                  <div
                    key={game.id}
                    className="offer-card"
                    style={{ backgroundImage: `url('${game.img}')` }}
                    title={game.title}
                  >
                    <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', zIndex: 2, pointerEvents: 'none' }}>
                      <span style={{ fontWeight: '600', fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{game.title}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{game.price}</span>
                      <button
                        onClick={() => setSelectedGame(game)}
                        style={{ alignSelf: 'flex-start', background: 'var(--accent-color)', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem', border: 'none', fontWeight: 'bold', pointerEvents: 'auto', cursor: 'pointer' }}
                      >
                        Get App
                      </button>
                    </div>
                  </div>
                )) : (
                  <div style={{ padding: '1rem', color: 'var(--text-secondary)' }}>No apps uploaded yet.</div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
