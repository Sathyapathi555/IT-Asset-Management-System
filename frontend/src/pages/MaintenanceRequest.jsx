import { useState, useEffect } from 'react';
import { apiRequest } from '../api';

export default function MaintenanceRequest({ user }) {
  const [assets, setAssets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ asset: '', scheduledDate: '', technician: '', notes: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const fetchRequests = async () => {
    try {
      const res = await apiRequest('/api/maintenance');
      setRequests(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error('[MaintenanceRequest] Failed to fetch requests:', err);
    }
  };

  const handleClear = async (id) => {
    try {
      await apiRequest(`/api/maintenance/${id}/clear`, { method: 'PATCH' });
      setRequests(requests.filter(r => r._id !== id));
    } catch (err) {
      setError('✗ Failed to clear request: ' + err.message);
    }
  };

  useEffect(() => {
    fetchRequests();
    apiRequest('/api/assets')
      .then(res => {
        console.log('[MaintenanceRequest] Assets response:', res);
        console.log('[MaintenanceRequest] Response type:', typeof res, 'Is array:', Array.isArray(res));
        
        // Handle case where response might be wrapped or not an array
        let data;
        if (Array.isArray(res)) {
          data = res;
        } else if (res?.data && Array.isArray(res.data)) {
          data = res.data;
        } else if (res?.assets && Array.isArray(res.assets)) {
          data = res.assets;
        } else {
          console.warn('[MaintenanceRequest] Unexpected response format:', res);
          data = [];
        }
        
        console.log('[MaintenanceRequest] Processed data:', data);
        const filtered = data.filter(a => a && a._id);
        console.log('[MaintenanceRequest] Filtered assets:', filtered);
        setAssets(filtered);
        setError(''); // Clear any previous errors when assets load successfully
      })
      .catch(err => {
        console.error('[MaintenanceRequest] Failed to fetch assets:', err);
        setError('Failed to load assets: ' + err.message);
        setAssets([]);
      });
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setMsg('');

    // Validate required field
    if (!form.asset) {
      setError('✗ Please select an asset');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(form).forEach(key => formData.append(key, form[key]));
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const res = await apiRequest('/api/maintenance', {
        method: 'POST',
        body: formData,
      });
      setMsg('✓ Maintenance request submitted successfully!');
      setForm({ asset: '', scheduledDate: '', technician: '', notes: '' });
      setImageFile(null);
      fetchRequests();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setError('✗ ' + (err.message || 'Failed to submit request'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Request Maintenance</h2>
        <p style={styles.subtitle}>Schedule maintenance for your assets</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <div style={styles.errorBox}>{error}</div>}
        {msg && <div style={styles.successBox}>{msg}</div>}

        <div style={styles.formGroup}>
          <label style={styles.label}>Select Asset *</label>
          <select name="asset" value={form.asset} onChange={handleChange} required style={styles.select}>
            <option value="">
              {Array.isArray(assets) && assets.length > 0 ? 'Choose an asset...' : 'Loading assets...'}
            </option>
            {Array.isArray(assets) && assets.length > 0 && assets.map(a => {
              try {
                if (!a || !a._id) {
                  console.warn('[MaintenanceRequest] Skipping invalid asset:', a);
                  return null;
                }
                return (
                  <option key={a._id} value={a._id}>
                    {a.name} ({a.assetId})
                  </option>
                );
              } catch (err) {
                console.error('[MaintenanceRequest] Error rendering asset option:', err, a);
                return null;
              }
            })}
          </select>
        </div>

        <div style={styles.formGrid}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Scheduled Date</label>
            <input
              name="scheduledDate"
              type="date"
              value={form.scheduledDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Technician</label>
            <input
              name="technician"
              placeholder="Technician name"
              value={form.technician}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Notes</label>
          <textarea
            name="notes"
            placeholder="Additional notes about the maintenance request"
            value={form.notes}
            onChange={handleChange}
            style={{...styles.input, minHeight: '100px', resize: 'vertical'}}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Defect Image (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImageFile(e.target.files[0] || null)}
            style={styles.input}
          />
        </div>

        <button type="submit" style={{...styles.button, opacity: loading ? 0.7 : 1}} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>

      {requests.length > 0 && (
        <div style={styles.historyCard}>
          <h3 style={styles.historyTitle}>Your Maintenance History</h3>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Asset</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Image</th>
                  <th style={styles.th}>Scheduled Date</th>
                  <th style={styles.th}>Technician</th>
                  <th style={styles.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req._id} style={styles.tr}>
                    <td style={styles.td}>{req.asset?.name || 'Unknown'}</td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badge,
                        backgroundColor: req.status === 'completed' ? '#28a745' : req.status === 'canceled' ? '#dc3545' : '#17a2b8'
                      }}>{req.status}</span>
                    </td>
                    <td style={styles.td}>
                      {req.imageUrl ? (
                        <a href={`http://localhost:5001${req.imageUrl}`} target="_blank" rel="noreferrer">
                          <img src={`http://localhost:5001${req.imageUrl}`} alt="Defect" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                        </a>
                      ) : '-'}
                    </td>
                    <td style={styles.td}>{req.scheduledDate ? new Date(req.scheduledDate).toLocaleDateString() : '-'}</td>
                    <td style={styles.td}>{req.technician || '-'}</td>
                    <td style={styles.td}>
                      {req.status === 'completed' && (
                        <button type="button" onClick={() => handleClear(req._id)} style={styles.clearBtn}>Clear Request</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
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
  form: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    maxWidth: '600px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  },
  select: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px'
  },
  errorBox: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb'
  },
  successBox: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    border: '1px solid #c3e6cb'
  },
  historyCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginTop: '30px',
    maxWidth: '800px'
  },
  historyTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#333'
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
    padding: '12px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
    borderBottom: '2px solid #ddd'
  },
  tr: {
    borderBottom: '1px solid #eee'
  },
  td: {
    padding: '12px',
    fontSize: '14px',
    color: '#333'
  },
  badge: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white'
  },
  clearBtn: {
    padding: '6px 12px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  }
};
