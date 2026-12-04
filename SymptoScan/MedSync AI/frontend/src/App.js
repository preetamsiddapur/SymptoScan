import { useState, useEffect } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import { Sidebar, Menu, MenuItem, sidebarClasses } from 'react-pro-sidebar';
import { FaHome, FaCommentMedical, FaFileInvoice, FaCog, FaStethoscope } from "react-icons/fa";
import { useLocation } from 'react-router-dom';
import CreateSession from './pages/CreateSession';
import UploadReport from './pages/UploadReport';
import SymtoScan from './pages/SymtoScan';

/* ── Inline SymtoScan logo ── */
function AppLogo({ size = 52 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Magnifier circle */}
      <circle cx="52" cy="52" r="38" stroke="#e11d48" strokeWidth="9" fill="rgba(9, 13, 22, 0.85)"/>
      {/* Handle */}
      <line x1="80" y1="80" x2="108" y2="108" stroke="#e11d48" strokeWidth="10" strokeLinecap="round"/>
      {/* ECG line */}
      <polyline points="22,52 32,52 38,36 44,68 50,44 56,60 62,52 82,52" stroke="#e11d48" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Person silhouette */}
      <circle cx="52" cy="56" r="7" fill="#e11d48" opacity="0.18"/>
      <circle cx="52" cy="47" r="4" fill="#e11d48"/>
      {/* Heart */}
      <path d="M49 57.5 Q49 54 52 56 Q55 54 55 57.5 Q55 60 52 62 Q49 60 49 57.5Z" fill="#e11d48"/>
      {/* Pixel squares (dissolve effect) */}
      <rect x="4" y="40" width="6" height="6" rx="1" fill="#e11d48" opacity="0.7"/>
      <rect x="12" y="32" width="5" height="5" rx="1" fill="#e11d48" opacity="0.5"/>
      <rect x="6" y="52" width="4" height="4" rx="1" fill="#e11d48" opacity="0.4"/>
      <rect x="14" y="44" width="3" height="3" rx="1" fill="#e11d48" opacity="0.3"/>
    </svg>
  );
}

function App() {
  const location = useLocation();
  
  // Splash screen
  const [splashDone, setSplashDone] = useState(false);
  const [splashFade, setSplashFade] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setSplashFade(true), 2400);
    const t2 = setTimeout(() => setSplashDone(true), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Sidebar & Settings States
  const [collapsed, setCollapsed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [openaiKey, setOpenaiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [edenKey, setEdenKey] = useState(localStorage.getItem('edenai_api_key') || '');
  const [bioKey, setBioKey] = useState(localStorage.getItem('biodigital_api_key') || '');
  
  const [showOpenAI, setShowOpenAI] = useState(false);
  const [showEden, setShowEden] = useState(false);
  const [showBio, setShowBio] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    localStorage.setItem('openai_api_key', openaiKey);
    localStorage.setItem('edenai_api_key', edenKey);
    localStorage.setItem('biodigital_api_key', bioKey);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleClear = () => {
    localStorage.removeItem('openai_api_key');
    localStorage.removeItem('edenai_api_key');
    localStorage.removeItem('biodigital_api_key');
    setOpenaiKey('');
    setEdenKey('');
    setBioKey('');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className={`App ${collapsed ? 'sidebar-collapsed' : 'sidebar-expanded'}`}>
      
      {/* ── 3-second Splash Shutter ── */}
      {!splashDone && (
        <div className={`splashScreen${splashFade ? ' fadeOut' : ''}`}>
          <div className="splashLogoWrap">
            <AppLogo size={120} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
                <span style={{ color: '#e11d48' }}>Symto</span>
                <span style={{ color: '#fb7185', marginLeft: '4px', marginRight: '8px' }}>❤</span>
                <span style={{ color: '#ffffff' }}>Scan</span>
              </div>
              <p className="splashTagline">Scan Symptoms. Get Insights. Stay Healthy.</p>
            </div>
            <div className="splashBar"><div className="splashBarFill" /></div>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', margin: '0', letterSpacing: '0.5px', opacity: 0.8 }}>Initializing AI Health Assistant...</p>
          </div>
        </div>
      )}

      <Sidebar className='sidebar'
        collapsed={collapsed}
        rootStyles={{
          position: "fixed",
          zIndex: 999,
          width: collapsed ? "80px" : "20vw",
          borderRight: "1.5px solid var(--glass-border)",
          boxShadow: "var(--hud-glow)",
          height: "100vh",
          [`.${sidebarClasses.container}`]: {
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(16px)',
            borderRight: 'none',
            color: 'var(--text-muted)',
            fontWeight: 600
          },
        }}>
        <Menu
          menuItemStyles={{
            button: ({ active }) => {
              return {
                background: active ? 'linear-gradient(90deg, rgba(225, 29, 72, 0.15) 0%, rgba(225, 29, 72, 0.02) 100%)' : undefined,
                color: active ? '#fb7185' : 'var(--text-muted)',
                borderLeft: active ? '4px solid #e11d48' : '4px solid transparent',
                paddingLeft: '20px',
                '&:hover': {
                  backgroundColor: 'rgba(225, 29, 72, 0.08)',
                  color: '#fb7185',
                },
              };
            },
          }}>
          <div style={{ 
            "width": "100%", 
            "display": "flex", 
            "justifyContent": "center", 
            "flexDirection": "column", 
            "alignItems": "center", 
            "marginBottom": "20px",
            "padding": "24px 10px 10px 10px",
            "borderBottom": "1px solid var(--glass-border)",
            "position": "relative"
          }}>
            {!collapsed && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <AppLogo size={52} />
                <div style={{ textAlign: 'center', lineHeight: 1.2 }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#e11d48' }}>Symto</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>Scan</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#e11d48' }}> AI</span>
                </div>
              </div>
            )}
            
            <button 
              onClick={() => setCollapsed(!collapsed)} 
              style={{
                background: "rgba(225, 29, 72, 0.12)",
                border: "1px solid rgba(225, 29, 72, 0.35)",
                color: "#fb7185",
                cursor: "pointer",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem",
                marginTop: collapsed ? "10px" : "12px",
                transition: "all 0.3s",
                transform: collapsed ? "rotate(180deg)" : "none",
              }}
              title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              ◀
            </button>
          </div>
          
          <MenuItem icon={<FaHome style={{ color: location.pathname === "/" ? "#fb7185" : "#9ca3af" }} />} component={<Link to="/" />} active={location.pathname === "/" ? true : undefined} >Home</MenuItem>
          <MenuItem icon={<FaCommentMedical style={{ color: location.pathname === "/new_session" ? "#fb7185" : "#9ca3af" }} />} component={<Link to="/new_session" />} active={location.pathname === "/new_session" ? true : undefined}>Create Session</MenuItem>
          <MenuItem icon={<FaFileInvoice style={{ color: location.pathname === "/new_report" ? "#fb7185" : "#9ca3af" }} />} component={<Link to="/new_report" />} active={location.pathname === "/new_report" ? true : undefined}>Analyse Report</MenuItem>
          <MenuItem icon={<FaStethoscope style={{ color: location.pathname === "/symtoscan" ? "#fb7185" : "#9ca3af" }} />} component={<Link to="/symtoscan" />} active={location.pathname === "/symtoscan" ? true : undefined}>SymtoScan AI</MenuItem>
          
          <div style={{ margin: '20px 15px', borderTop: '1px solid var(--glass-border)' }} />
          
          <MenuItem icon={<FaCog style={{ color: '#9ca3af' }} />} onClick={() => setShowSettings(true)}>Settings</MenuItem>
        </Menu>
      </Sidebar>
      
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new_session" element={<CreateSession />} />
          <Route path="/new_report" element={<UploadReport />} />
          <Route path="/symtoscan" element={<SymtoScan />} />
        </Routes>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="settings-overlay" onClick={() => setShowSettings(false)}>
          <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-header">
              <h3>⚙️ System API Configuration</h3>
              <button className="close-btn" onClick={() => setShowSettings(false)}>&times;</button>
            </div>
            <div className="settings-body">
              <p className="settings-intro">
                Configure your custom API credentials here. These keys are stored locally in your browser and used to power advanced AI features.
              </p>
              
              <div className="setting-group">
                <div className="setting-label-row">
                  <label>OpenAI API Key</label>
                  {openaiKey ? <span className="status-badge connected">Active</span> : <span className="status-badge missing">Not Configured</span>}
                </div>
                <div className="input-with-icon">
                  <input 
                    type={showOpenAI ? "text" : "password"} 
                    value={openaiKey} 
                    onChange={(e) => setOpenaiKey(e.target.value)} 
                    placeholder="sk-..."
                  />
                  <button type="button" className="btn-toggle-show" onClick={() => setShowOpenAI(!showOpenAI)}>
                    {showOpenAI ? "Hide" : "Show"}
                  </button>
                </div>
                <small className="help-text">
                  Used for interactive chatbot responses, clinical note builder, and page explanations. Get a key at <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer">OpenAI API Keys Portal</a>.
                </small>
              </div>

              <div className="setting-group">
                <div className="setting-label-row">
                  <label>EdenAI API Key</label>
                  {edenKey ? <span className="status-badge connected">Active</span> : <span className="status-badge missing">Not Configured</span>}
                </div>
                <div className="input-with-icon">
                  <input 
                    type={showEden ? "text" : "password"} 
                    value={edenKey} 
                    onChange={(e) => setEdenKey(e.target.value)} 
                    placeholder="ey..."
                  />
                  <button type="button" className="btn-toggle-show" onClick={() => setShowEden(!showEden)}>
                    {showEden ? "Hide" : "Show"}
                  </button>
                </div>
                <small className="help-text">
                  Alternative provider for text translation and secondary analysis tools.
                </small>
              </div>

              <div className="setting-group">
                <div className="setting-label-row">
                  <label>BioDigital Developer Key</label>
                  {bioKey ? <span className="status-badge connected">Active</span> : <span className="status-badge missing">Not Configured</span>}
                </div>
                <div className="input-with-icon">
                  <input 
                    type={showBio ? "text" : "password"} 
                    value={bioKey} 
                    onChange={(e) => setBioKey(e.target.value)} 
                    placeholder="dk-..."
                  />
                  <button type="button" className="btn-toggle-show" onClick={() => setShowBio(!showBio)}>
                    {showBio ? "Hide" : "Show"}
                  </button>
                </div>
                <small className="help-text">
                  Used to authenticate 3D anatomical viewer. Defaults to development key if empty.
                </small>
              </div>

              {saveSuccess && (
                <div className="success-toast">
                  ✓ Credentials saved and loaded successfully!
                </div>
              )}
            </div>
            
            <div className="settings-footer">
              <button className="btn-clear" onClick={handleClear}>Clear Keys</button>
              <button className="btn-save" onClick={handleSave}>Save Settings</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
