import { useState, useEffect } from 'react';
import { apiRequest } from '../api';

export default function Dashboard({ user }) {
  const [assets, setAssets] = useState([]);
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAssets();
  }, [type, location, status]);

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (type) params.append('type', type);
      if (location) params.append('location', location);
      if (status) params.append('status', status);
      const queryString = params.toString();
      const url = '/api/dashboard/assets' + (queryString ? '?' + queryString : '');
      console.log('[Dashboard] Fetching assets from:', url);
      
      const res = await apiRequest(url);
      console.log('[Dashboard] Assets response:', res);
      
      const data = Array.isArray(res) ? res : (res?.data || res?.assets || []);
      const filtered = data.filter(a => a && a._id);
      console.log('[Dashboard] Filtered assets:', filtered);
      setAssets(filtered);
    } catch (err) {
      console.error('[Dashboard] Failed to fetch assets:', err);
      setAssets([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#28a745';
      case 'inactive': return '#ffc107';
      case 'maintenance': return '#fd7e14';
      case 'retired': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Asset Dashboard</h2>
        <p style={styles.subtitle}>Manage and monitor all assets</p>
      </div>

      <div style={styles.filterCard}>
        <h3 style={styles.filterTitle}>Filter Assets</h3>
        <div style={styles.filterGrid}>
          <div style={styles.filterGroup}>
            <label style={styles.label}>Type</label>
            <input
              placeholder="e.g. router, monitor"
              value={type}
              onChange={e => setType(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.filterGroup}>
            <label style={styles.label}>Location</label>
            <input
              placeholder="e.g. it lab, office"
              value={location}
              onChange={e => setLocation(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.filterGroup}>
            <label style={styles.label}>Status</label>
            <input
              placeholder="e.g. active, inactive"
              value={status}
              onChange={e => setStatus(e.target.value)}
              style={styles.input}
            />
          </div>
        </div>
      </div>

      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h3 style={styles.tableTitle}>Assets ({assets.length})</h3>
          {loading && <span style={styles.loadingText}>Loading...</span>}
        </div>
        
        {assets.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No assets found</p>
          </div>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Location</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Manager</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((a, idx) => (
                  <tr key={a._id} style={{...styles.tr, backgroundColor: idx % 2 === 0 ? '#f9f9f9' : 'white'}}>
                    <td style={styles.td}><strong>{a.name}</strong></td>
                    <td style={styles.td}>{a.type}</td>
                    <td style={styles.td}>{a.location}</td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badge,
                        backgroundColor: getStatusColor(a.status),
                        color: 'white'
                      }}>{a.status}</span>
                    </td>
                    <td style={styles.td}>{a.manager?.name || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f8f9fa',
    flex: 1,
    minHeight: '100%'
  },
  header: {
    marginBottom: '30px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 10px 0'
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    margin: 0
  },
  filterCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '30px'
  },
  filterTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginTop: 0,
    marginBottom: '15px'
  },
  filterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
    marginBottom: '5px'
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'inherit'
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  tableHeader: {
    padding: '20px',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  tableTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    margin: 0
  },
  loadingText: {
    fontSize: '12px',
    color: '#007bff'
  },
  tableWrapper: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  thead: {
    backgroundColor: '#f5f5f5'
  },
  th: {
    padding: '15px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
    borderBottom: '2px solid #ddd'
  },
  tr: {
    borderBottom: '1px solid #eee',
    transition: 'background-color 0.2s'
  },
  td: {
    padding: '15px',
    fontSize: '14px',
    color: '#333'
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600'
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#999'
  }
};
