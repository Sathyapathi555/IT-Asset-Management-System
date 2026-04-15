/**
 * CORRECTED MaintenanceRequest Component
 * 
 * Key Fixes:
 * 1. ✅ Safe state initialization with empty defaults
 * 2. ✅ Proper dropdown rendering with null checks
 * 3. ✅ Form validation before submission
 * 4. ✅ Safe API response handling
 * 5. ✅ Guard against undefined user object
 */

import { useState, useEffect } from 'react';
import { apiRequest } from '../api';

export default function MaintenanceRequest({ user }) {
  // ✅ CORRECT: Initialize state with safe defaults
  const [assets, setAssets] = useState([]); // Not undefined!
  const [form, setForm] = useState({
    asset: '',
    scheduledDate: '',
    technician: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [assetsLoading, setAssetsLoading] = useState(true);

  // ✅ CORRECT: Safe API response handling
  useEffect(() => {
    const fetchAssets = async () => {
      setAssetsLoading(true);
      try {
        const response = await apiRequest('/api/assets');
        
        // Handle various response formats
        let assetData = [];
        if (Array.isArray(response)) {
          assetData = response;
        } else if (response?.data && Array.isArray(response.data)) {
          assetData = response.data;
        } else if (response?.assets && Array.isArray(response.assets)) {
          assetData = response.assets;
        } else {
          console.warn('[Maintenance] Unexpected response format:', response);
        }
        
        // Validate each asset
        const validAssets = assetData.filter(asset => {
          return (
            asset &&
            typeof asset === 'object' &&
            asset._id &&
            asset.name &&
            asset.assetId
          );
        });
        
        console.log('[Maintenance] Valid assets loaded:', validAssets.length);
        setAssets(validAssets);
        setError('');
        
      } catch (err) {
        console.error('[Maintenance] Error fetching assets:', err);
        setError(`Failed to load assets: ${err.message}`);
        setAssets([]);
      } finally {
        setAssetsLoading(false);
      }
    };

    fetchAssets();
  }, []);

  // ✅ CORRECT: Safe form input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ CORRECT: Comprehensive form submission with validation
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    // Validate asset selection
    if (!form.asset || !form.asset.trim()) {
      setError('❌ Please select an asset');
      return;
    }

    // Guard against undefined or missing user
    if (!user || !user.id) {
      setError('❌ You must be logged in to request maintenance');
      return;
    }

    setLoading(true);

    try {
      // Prepare sanitized request data
      const maintenanceRequest = {
        asset: form.asset.trim(),
        scheduledDate: form.scheduledDate || null,
        technician: form.technician?.trim() || null,
        notes: form.notes?.trim() || null
      };

      console.log('[Maintenance] Submitting:', maintenanceRequest);

      // Submit to API
      const response = await apiRequest('/api/maintenance', {
        method: 'POST',
        body: JSON.stringify(maintenanceRequest)
      });

      // Validate response has required fields
      if (!response || !response._id) {
        throw new Error('Invalid server response');
      }

      console.log('[Maintenance] Success:', response);
      setMsg('✅ Maintenance request submitted successfully!');
      
      // Reset form
      setForm({
        asset: '',
        scheduledDate: '',
        technician: '',
        notes: ''
      });

      // Auto-clear message
      setTimeout(() => setMsg(''), 3000);

    } catch (err) {
      console.error('[Maintenance] Submission error:', err);
      setError(`❌ ${err.message || 'Failed to submit request'}`);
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
          <select
            name="asset"
            value={form.asset}
            onChange={handleChange}
            required
            disabled={assetsLoading || loading}
            style={styles.select}
          >
            <option value="">
              {assetsLoading ? 'Loading assets...' :
               assets.length === 0 ? 'No assets available' :
               'Choose an asset...'}
            </option>
            
            {/* ✅ CORRECT: Safe dropdown rendering */}
            {Array.isArray(assets) && assets.length > 0 && assets.map(asset => {
              try {
                // Guard: check all required properties exist
                if (!asset || !asset._id || !asset.name || !asset.assetId) {
                  console.warn('[Dropdown] Invalid asset:', asset);
                  return null;
                }

                return (
                  <option key={asset._id} value={asset._id}>
                    {asset.name} (ID: {asset.assetId})
                  </option>
                );
              } catch (error) {
                console.error('[Dropdown] Render error:', error, asset);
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
              disabled={loading}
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
              disabled={loading}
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
            disabled={loading}
            style={{...styles.input, minHeight: '100px', resize: 'vertical'}}
          />
        </div>

        <button
          type="submit"
          style={{
            ...styles.button,
            opacity: loading || assetsLoading ? 0.7 : 1,
            cursor: (loading || assetsLoading) ? 'not-allowed' : 'pointer'
          }}
          disabled={loading || assetsLoading}
        >
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
}

// Styles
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
    boxSizing: 'border-box',
    cursor: 'pointer'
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
  }
};
