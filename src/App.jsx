import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, 
  Microscope, 
  FlaskConical, 
  Calculator, 
  Languages, 
  Search, 
  FileText, 
  ChevronRight,
  Home,
  Layout,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import Panda from './components/Panda';

const MODULES = [
  { id: 'dashboard', name: 'Dashboard', icon: Home, type: 'system' },
  { id: 'pharmacology', name: 'Pharmacology and Pathalogy', icon: FlaskConical, type: 'module' },
  { id: 'microbiology', name: 'Pharmaceuticals Microbiology', icon: Microscope, type: 'module' },
  { id: 'pharmaceutics-2a', name: 'Pharmaceutic Two - A', icon: Layout, type: 'module' },
  { id: 'pharmaceutics-2b', name: 'Pharmaceutic Two - B', icon: Layout, type: 'module' },
  { id: 'biostats', name: 'Bio Statistics', icon: Calculator, type: 'module' },
  { id: 'english', name: 'English', icon: Languages, type: 'module' },
];

const PHARMA_NOTES = [
  "Aging and Medication_ A Simple Guide.pdf",
  "Calcium Channel Blockers Study Note.pdf",
  "Drug Development_ From Lab to Pharmacy.pdf",
  "Good Storage Practices for Medicines.pdf",
  "Liver and Kidney Drug Handling.pdf",
  "Pediatric Pharmacology Simplified Study Guide.pdf",
  "Pharmacoeconomics_ Simple Notes and Concepts.pdf",
  "Pharmacology Notes Overview and Breakdown.pdf",
  "Pharmacovigilance_ Keeping Medicines Safe.pdf",
  "Pregnancy and Breastfeeding Medication Safety.pdf",
  "Understanding Angina and Heart Medications.pdf",
  "Understanding Drug Information Essentials.pdf",
  "Understanding Drug Interactions_ A Simple Guide.pdf",
  "Understanding Drug Journey in Body.pdf",
  "Understanding Good Manufacturing Practices (GMP).pdf",
  "Understanding How Drugs Work.pdf",
  "Understanding Medical Prescriptions.pdf",
];

const App = () => {
  const [user, setUser] = useState(() => localStorage.getItem('noterx-user'));
  const [activeModule, setActiveModule] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tempUserName, setTempUserName] = useState('');
  const [isTimeOut, setIsTimeOut] = useState(false);

  useEffect(() => {
    if (!user) return;

    let timeout;
    const resetTimer = () => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        setIsTimeOut(true);
        setTimeout(() => {
          localStorage.removeItem('noterx-user');
          setUser('');
          setIsTimeOut(false);
        }, 5000); // Show sleeping panda for 5 seconds
      }, 120000); // 2 minutes
    };

    resetTimer();
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keypress', resetTimer);

    return () => {
      if (timeout) clearTimeout(timeout);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keypress', resetTimer);
    };
  }, [user]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (tempUserName.trim()) {
      localStorage.setItem('noterx-user', tempUserName);
      setUser(tempUserName);
    }
  };

  const changeModule = (moduleId) => {
    setIsLoading(true);
    setActiveModule(moduleId);
    setSearchQuery('');
    setTimeout(() => setIsLoading(false), 600); // Simulate loading
  };

  const filteredNotes = useMemo(() => {
    if (activeModule !== 'pharmacology') return [];
    return PHARMA_NOTES.filter(note => 
      note.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeModule, searchQuery]);

  if (!user) {
    return (
      <div className="auth-wrapper" style={{minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', boxSizing: 'border-box'}}>
        <div className="auth-container animate-fade-in">
          <div className="logo" style={{justifyContent: 'center', marginBottom: '1rem'}}>
            <FlaskConical size={40} />
            <span style={{fontSize: '2rem'}}>NoteRx</span>
          </div>
          <Panda />
          <h2 style={{textAlign: 'center', marginBottom: '0.75rem', color: 'var(--text)'}}>Welcome, Scholar!</h2>
          <p style={{textAlign: 'center', color: 'var(--text-muted)', marginBottom: '1.5rem'}}>Enter your name to start your studies.</p>
          <form onSubmit={handleLogin}>
            <input 
              type="text" 
              className="auth-input" 
              placeholder="Your Full Name" 
              value={tempUserName}
              onChange={(e) => setTempUserName(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Start Learning</button>
          </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      );
    }

    if (activeModule === 'dashboard') {
      const hours = new Date().getHours();
      const greeting = hours < 12 ? 'Good Morning' : hours < 18 ? 'Good Afternoon' : 'Good Evening';

      return (
        <div className="animate-fade-in">
          <header className="header">
            <p style={{color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Dashboard Overview</p>
            <div style={{position: 'relative'}}>
              <h1>{greeting}, {user}!</h1>
              <Panda isDashboard={true} />
            </div>
            <p>Ready to continue your medical journey? You have 17 notes waiting for review in Pharmacology.</p>
          </header>
          
          <div className="notes-grid">
            <div className="note-card" onClick={() => changeModule('pharmacology')}>
              <div className="note-icon"><FlaskConical size={24} /></div>
              <h3 className="note-title">Pharmacology & Pathalogy</h3>
              <p className="note-meta">{PHARMA_NOTES.length} Study Notes Available</p>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: '600', marginTop: '0.5rem'}}>
                Continue Reading <ChevronRight size={18} />
              </div>
            </div>
            
            <div className="note-card" style={{opacity: 0.7, background: '#fef3c7'}}>
              <div className="note-icon"><GraduationCap size={24} /></div>
              <h3 className="note-title">Next Learning Tool</h3>
              <p className="note-meta">Interactive Quizzes coming soon.</p>
            </div>
          </div>
        </div>
      );
    }

    const currentModule = MODULES.find(m => m.id === activeModule);

    return (
      <div className="animate-fade-in">
        <header className="header">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem'}}>
            <div>
              <p style={{color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem'}}>Course Module</p>
              <h1>{currentModule?.name}</h1>
              <p>Clinical study guides and research papers for {currentModule?.name}.</p>
            </div>
            {activeModule === 'pharmacology' && (
              <div style={{position: 'relative', width: '100%', maxWidth: '400px'}}>
                <Search size={18} style={{position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} />
                <input 
                  type="text" 
                  placeholder="Filter module notes..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="auth-input"
                  style={{marginBottom: 0, paddingLeft: '2.5rem', background: 'white'}}
                />
              </div>
            )}
          </div>
        </header>

        {activeModule === 'pharmacology' ? (
          <div className="notes-grid">
            {filteredNotes.map((note, index) => (
              <div key={index} className="note-card" onClick={() => window.open(`/notes/Pharmacology and Pathalogy/${note}`, '_blank')}>
                <div className="note-icon"><FileText size={24} /></div>
                <div>
                  <h3 className="note-title">{note.replace('.pdf', '')}</h3>
                  <div className="note-meta">
                    <BookOpen size={14} /> PDF Document
                  </div>
                </div>
                <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'flex-end'}}>
                  <ExternalLink size={18} style={{color: 'var(--primary)'}} />
                </div>
              </div>
            ))}
            {filteredNotes.length === 0 && (
              <div className="empty-state" style={{gridColumn: '1 / -1'}}>
                <Search size={48} style={{color: 'var(--border)', marginBottom: '1rem'}} />
                <h3>No notes found</h3>
                <p>Try searching with a different term.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="empty-state">
            <GraduationCap size={48} style={{color: 'var(--primary)', marginBottom: '1.5rem'}} />
            <h3>Module Locked</h3>
            <p>Content for {currentModule?.name} is being prepared by our medical faculty.</p>
            <button className="btn-primary" style={{marginTop: '2rem'}} onClick={() => changeModule('dashboard')}>Return to Dashboard</button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo" onClick={() => changeModule('dashboard')} style={{cursor: 'pointer'}}>
          <FlaskConical size={32} />
          <span>NoteRx</span>
        </div>
        
        <nav className="nav-links">
          {MODULES.map((m) => (
            <div 
              key={m.id} 
              className={`nav-item ${activeModule === m.id ? 'active' : ''}`}
              onClick={() => changeModule(m.id)}
            >
              <m.icon size={20} />
              <span>{m.name}</span>
            </div>
          ))}
        </nav>

        <div className="study-progress-card" style={{marginTop: 'auto', padding: '1.25rem', background: '#fffbeb', borderRadius: '1rem', border: '1px solid var(--border)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}>
            <div style={{width: '32px', height: '32px', minWidth: '32px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold'}}>
              {user.charAt(0)}
            </div>
            <div style={{overflow: 'hidden'}}>
              <p style={{fontSize: '0.875rem', fontWeight: '700', whiteSpace: 'nowrap', textOverflow: 'ellipsis', color: '#451a03'}}>{user}</p>
              <p 
                onClick={() => { localStorage.removeItem('noterx-user'); setUser(''); }} 
                style={{cursor: 'pointer', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 'bold', textDecoration: 'underline'}}
              >
                Sign Out
              </p>
            </div>
          </div>
          <div className="progress-bar-container">
            <div style={{height: '6px', background: 'white', borderRadius: '3px', overflow: 'hidden'}}>
              <div style={{width: '15%', height: '100%', background: 'var(--primary)'}}></div>
            </div>
            <p style={{fontSize: '0.7rem', color: '#92400e', marginTop: '0.5rem', fontWeight: '600'}}>1/6 Modules Completed</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {renderContent()}
      </main>

      {isTimeOut && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(254, 252, 232, 0.9)',
          backdropFilter: 'blur(8px)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <Panda isSleeping={true} isCentered={true} />
          <h2 style={{color: 'var(--primary)', marginTop: '4rem', fontSize: '2rem'}}>Session Expired</h2>
          <p style={{color: 'var(--text-muted)'}}>The student is tired. Logging out...</p>
        </div>
      )}
    </div>
  );
};

export default App;
