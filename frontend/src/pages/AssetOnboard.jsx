import { useState, useEffect } from 'react';
import { apiRequest } from '../api';

export default function AssetOnboard() {
  const [form, setForm] = useState({
    assetId: '',
    name: '',
    type: '',
    location: '',
    manager: '',
    installationLocation: '',
    amc: '',
    purchaseOrder: ''
  });
  const [managers, setManagers] = useState([]);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiRequest('/api/auth/managers')
      .then(res => {
        console.log('[AssetOnboard] Managers response:', res);
        // Managers endpoint returns an array directly
        const data = Array.isArray(res) ? res : (res?.data || res?.managers || []);
        const filtered = data.filter(m => m && m._id);
        setManagers(filtered);
        setError('');
      })
      .catch(err => {
        console.error('[AssetOnboard] Failed to fetch managers:', err);
        setError('Failed to load managers: ' + err.message);
        setManagers([]);
      });
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setMsg('');

    // Validate required fields
    if (!form.assetId.trim()) {
      setError('✗ Asset ID is required');
      return;
    }
    if (!form.name.trim()) {
      setError('✗ Asset Name is required');
      return;
    }
    if (!form.type.trim()) {
      setError('✗ Type is required');
      return;
    }
    if (!form.location.trim()) {
      setError('✗ Location is required');
      return;
    }
    if (!form.manager) {
      setError('✗ Please select an asset manager');
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest('/api/assets', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setMsg('✓ Asset onboarded successfully!');
      setForm({ assetId: '', name: '', type: '', location: '', manager: '', installationLocation: '', amc: '', purchaseOrder: '' });
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setError('✗ ' + (err.message || 'Failed to onboard asset'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Onboard New Asset</h2>
        <p style={styles.subtitle}>Add a new asset to the system</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <div style={styles.errorBox}>{error}</div>}
        {msg && <div style={styles.successBox}>{msg}</div>}

        <fieldset style={styles.fieldset}>
          <legend style={styles.legend}>Basic Information</legend>
          
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Asset ID *</label>
              <input
                name="assetId"
                placeholder="e.g. ASSET-001"
                value={form.assetId}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Asset Name *</label>
              <input
                name="name"
                placeholder="e.g. Monitor"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Type *</label>
              <input
                name="type"
                placeholder="e.g. router, monitor, server"
                value={form.type}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Location *</label>
              <input
                name="location"
                placeholder="e.g. IT Lab, Office A"
                value={form.location}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>
        </fieldset>

        <fieldset style={styles.fieldset}>
          <legend style={styles.legend}>Management & Details</legend>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Assigned Manager *</label>
            <select name="manager" value={form.manager} onChange={handleChange} required style={styles.select}>
              <option value="">
                {Array.isArray(managers) && managers.length > 0 ? 'Select a manager...' : 'Loading managers...'}
              </option>
              {Array.isArray(managers) && managers.length > 0 && managers.map(m => {
                try {
                  if (!m || !m._id) {
                    console.warn('[AssetOnboard] Skipping invalid manager:', m);
                    return null;
                  }
                  return (
                    <option key={m._id} value={m._id}>
                      {m.name} ({m.email})
                    </option>
                  );
                } catch (err) {
                  console.error('[AssetOnboard] Error rendering manager option:', err, m);
                  return null;
                }
              })}
            </select>
          </div>

          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Installation Location</label>
              <input
                name="installationLocation"
                placeholder="Specific installation location"
                value={form.installationLocation}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>AMC Provider</label>
              <input
                name="amc"
                placeholder="Annual Maintenance Contract provider"
                value={form.amc}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Purchase Order</label>
            <input
              name="purchaseOrder"
              placeholder="Purchase order reference"
              value={form.purchaseOrder}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
        </fieldset>

        <button type="submit" style={{...styles.button, opacity: loading ? 0.7 : 1}} disabled={loading}>
          {loading ? 'Onboarding...' : 'Onboard Asset'}
        </button>
      </form>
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
    maxWidth: '700px'
  },
  fieldset: {
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
    padding: '20px',
    marginBottom: '20px'
  },
  legend: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    padding: '0 8px'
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
    backgroundColor: '#28a745',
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
  }
};
