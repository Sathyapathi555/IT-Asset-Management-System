import { useState, useEffect } from 'react';
import Signup from './pages/Signup';
import Login from './pages/Login';
import AssetOnboard from './pages/AssetOnboard';
import MaintenanceRequest from './pages/MaintenanceRequest';
import MaintenanceHandler from './pages/MaintenanceHandler';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(true);

  // Restore user from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setPage('dashboard');
      } catch (err) {
        console.error('Failed to restore user session:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleSignupSuccess = (userData) => {
    setUser(userData);
    setPage('dashboard');
  };

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setPage('login');
  };

  // Simple router for demonstration
  const renderPage = () => {
    if (loading) return <div style={styles.loadingContainer}><p>Loading...</p></div>;
    if (page === 'signup') return <Signup onPageChange={setPage} onSignupSuccess={handleSignupSuccess} />;
    if (page === 'onboard') return <AssetOnboard />;
    if (page === 'maintenance') return <MaintenanceRequest user={user} />;
    if (page === 'maintenance_handler') return <MaintenanceHandler user={user} />;
    if (page === 'dashboard') return <Dashboard user={user} />;
    if (!user) return <Login onLogin={handleLogin} onPageChange={setPage} />;
    return <div>Welcome, {user.name} ({user.role})
      <div>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('maintenance')}>Request Maintenance</button>
        {(user.role === 'admin' || user.role === 'asset_manager') && (
          <>
            <button onClick={() => setPage('maintenance_handler')}>Handle Maintenance</button>
            <button onClick={() => setPage('onboard')}>Onboard Asset</button>
          </>
        )}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>;
  };

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.navLeft}>
            <h1 style={styles.navTitle}>📦 Asset Management System</h1>
          </div>
          <div style={styles.navRight}>
            {!user ? (
              <>
                <button onClick={() => setPage('login')} style={{...styles.navButton, backgroundColor: page === 'login' ? '#0056b3' : '#007bff'}}>Login</button>
                <button onClick={() => setPage('signup')} style={{...styles.navButton, backgroundColor: page === 'signup' ? '#0056b3' : '#007bff'}}>Sign Up</button>
              </>
            ) : (
              <>
                <span style={styles.userInfo}>👤 {user.name} ({user.role})</span>
                <button onClick={() => setPage('dashboard')} style={{...styles.navButton, backgroundColor: page === 'dashboard' ? '#004085' : '#0056b3'}}>Dashboard</button>
                <button onClick={() => setPage('maintenance')} style={{...styles.navButton, backgroundColor: page === 'maintenance' ? '#004085' : '#0056b3'}}>Maintenance</button>
                {(user.role === 'admin' || user.role === 'asset_manager') && (
                  <>
                    <button onClick={() => setPage('maintenance_handler')} style={{...styles.navButton, backgroundColor: page === 'maintenance_handler' ? '#e0a800' : '#ffc107', color: '#333'}}>Manage Maintenance</button>
                    <button onClick={() => setPage('onboard')} style={{...styles.navButton, backgroundColor: page === 'onboard' ? '#218838' : '#28a745'}}>Onboard</button>
                  </>
                )}
                <button onClick={handleLogout} style={{...styles.navButton, backgroundColor: '#dc3545'}}>Logout</button>
              </>
            )}
          </div>
        </div>
      </nav>
      <main style={styles.main}>
        {renderPage()}
      </main>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa'
  },
  nav: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '15px 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  navLeft: {
    flex: 1
  },
  navTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    margin: 0,
    whiteSpace: 'nowrap'
  },
  navRight: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'flex-end'
  },
  userInfo: {
    fontSize: '14px',
    color: '#ecf0f1',
    marginRight: '10px'
  },
  navButton: {
    padding: '8px 14px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
    whiteSpace: 'nowrap'
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  loadingContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    color: '#666'
  }
};
