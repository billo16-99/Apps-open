import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, ChevronDown, MonitorPlay, 
  Library, Users, MessageSquare, Settings, HelpCircle,
  Plus, Upload, ChevronRight
} from 'lucide-react';
import { insforge } from './insforge';
import Login from './Login';
import UploadAdmin from './UploadAdmin';
import './App.css';

function App() {
  const [session, setSession] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('store');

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
  }, []);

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
    { icon: <MessageSquare size={18} />, label: 'Friends', view: 'friends' },
    ...(isAdmin ? [{ icon: <Upload size={18} />, label: 'Upload Hub', view: 'upload' }] : []),
  ];

  const bottomSidebarItems = [
    { icon: <Settings size={18} />, label: 'Settings' },
    { icon: <HelpCircle size={18} />, label: 'Help' },
  ];

  const offers = [
    { id: 1, title: 'Hogwarts Legacy', img: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=600&auto=format&fit=crop' }, // castle
    { id: 2, title: 'Call of Duty', img: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=600&auto=format&fit=crop' }, // soldier/combat
    { id: 3, title: 'FIFA 23', img: 'https://images.unsplash.com/photo-1518605368461-1e12ceccb877?q=80&w=600&auto=format&fit=crop' }, // soccer ball
    { id: 4, title: 'Mass Effect', img: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop' }, // space
  ];

  if (loading) {
    return <div style={{height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#120e0f', color: 'white'}}>Loading...</div>;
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
              <div key={index} className="menu-item">
                {item.icon}
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="friend-group-btn">
            Friend chat<br/>and Group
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
            <div className="user-profile">
              <img src={currentUser?.avatar_url || 'https://i.pravatar.cc/150?img=12'} alt="Profile" className="user-avatar" />
              <span className="user-name">{currentUser?.name || currentUser?.email?.split('@')[0] || 'User'}</span>
              <ChevronDown size={14} color="var(--text-secondary)" />
            </div>
          </div>
        </nav>

        {/* CONDITIONAL VIEW RENDERING */}
        {currentView === 'upload' && isAdmin ? (
          <UploadAdmin />
        ) : (
          <>
            {/* MOBILE HERO HEADER */}
            <div className="mobile-section-header">
              <span>Featured</span>
              <ChevronRight size={18} />
            </div>

            {/* HERO SECTION */}
            <section className="hero-wrapper">
              <div className="hero-main" style={{ backgroundImage: "linear-gradient(180deg, rgba(20,10,12,0.1) 0%, rgba(20,10,12,0.9) 100%), url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" }}>
                <div className="hero-tags">
                  <span className="tag">Cats</span>
                  <span className="tag">Adventure</span>
                  <span className="tag">Cyberpunk</span>
                  <span className="tag">Atmosphere</span>
                  <span className="tag" style={{ border: 'none', background: 'transparent' }}><Plus size={14}/></span>
                </div>
                
                <div className="hero-content">
                  <div>
                    <h1 className="hero-title">STRAY</h1>
                    <div className="friends-playing">
                      <div className="friends-avatars">
                        <img src="https://i.pravatar.cc/150?img=3" alt="Friend 1" />
                        <img src="https://i.pravatar.cc/150?img=4" alt="Friend 2" />
                        <img src="https://i.pravatar.cc/150?img=5" alt="Friend 3" />
                      </div>
                      <span className="friends-text">7 Friends</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ width: '16px', height: '2px', background: 'var(--accent-color)', display: 'block'}}></span>
                    <span style={{ width: '4px', height: '2px', background: 'var(--accent-color)', display: 'block'}}></span>
                    <span style={{ width: '4px', height: '2px', background: 'var(--accent-color)', display: 'block'}}></span>
                  </div>
                </div>
              </div>

              <div className="hero-side">
                <div className="details-card">
                  <h2 className="details-title">Stray</h2>
                  <p className="details-desc">
                    Lost, alone and separated from family, a stray cat must untangle an ancient mystery to escape a long-forgotten cybercity and find their way home.
                  </p>
                  <div className="price-row">$17.99 USD</div>
                  <div className="action-row">
                    <button className="btn-primary">Available now</button>
                    <MonitorPlay color="white" />
                  </div>
                </div>
                
                <div className="side-thumbnails">
                  <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1574158622602-c615c4d243f5?q=80&w=400&auto=format&fit=crop')" }}></div>
                  <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=400&auto=format&fit=crop')" }}></div>
                </div>
              </div>
            </section>

            {/* MOBILE OFFERS HEADER */}
            <div className="mobile-section-header">
              <span>Special offers</span>
              <ChevronRight size={18} />
            </div>

            {/* SPECIAL OFFERS GRID */}
            <section className="offers-section">
              <div className="offers-header desktop-only">
                <h3 className="offers-title">Special offers</h3>
                <span className="learn-more">Learn more</span>
              </div>
              
              <div className="offers-grid">
                {offers.map((offer) => (
                  <div 
                    key={offer.id} 
                    className="offer-card"
                    style={{ backgroundImage: `url('${offer.img}')` }}
                    title={offer.title}
                  >
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
