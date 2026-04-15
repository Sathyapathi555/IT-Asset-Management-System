import { useState, useEffect } from 'react';
import { apiRequest } from '../api';

export default function MaintenanceHandler({ user }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updateMsg, setUpdateMsg] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/maintenance');
      const data = Array.isArray(res) ? res : [];
      setRequests(data);
    } catch (err) {
      console.error('[MaintenanceHandler] Fetch error:', err);
      setError('Failed to load maintenance requests');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (req) => {
    setEditingId(req._id);
    setEditForm({
      status: req.status || 'requested',
      technician: req.technician || '',
      scheduledDate: req.scheduledDate ? req.scheduledDate.substring(0, 10) : '',
      expenditure: req.expenditure || 0,
      notes: req.notes || ''
    });
    setUpdateMsg('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSave = async (id) => {
    try {
      const res = await apiRequest(`/api/maintenance/${id}`, {
        method: 'PUT',
        body: JSON.stringify(editForm),
      });
      
      setUpdateMsg('✓ Updated successfully');
      setEditingId(null);
      // Update local state
      setRequests(requests.map(r => r._id === id ? { ...r, ...editForm, ...res } : r));
    } catch (err) {
      console.error('[MaintenanceHandler] Update error:', err);
      setUpdateMsg('✗ Failed to update');
    }
  };

  if (loading) return <div style={styles.center}><p>Loading requests...</p></div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Handle Maintenance Requests</h2>
        <p style={styles.subtitle}>Review and manage maintenance tickets</p>
      </div>

      {error && <div style={styles.error}>{error}</div>}
      {updateMsg && (
        <div style={{ ...styles.msg, backgroundColor: updateMsg.includes('✓') ? '#d4edda' : '#f8d7da', color: updateMsg.includes('✓') ? '#155724' : '#721c24' }}>
          {updateMsg}
        </div>
      )}

      {requests.length === 0 ? (
        <div style={styles.emptyState}>No maintenance requests found.</div>
      ) : (
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>Asset</th>
                <th style={styles.th}>Requested By</th>
                <th style={styles.th}>Image</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Technician</th>
                <th style={styles.th}>Scheduled Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req._id} style={styles.tr}>
                  {editingId === req._id ? (
                    // Edit Mode
                    <>
                      <td style={styles.td}><strong>{req.asset?.name || 'Unknown'}</strong></td>
                      <td style={styles.td}>{req.requestedBy?.name || 'Unknown'}</td>
                      <td style={styles.td}>
                        {req.imageUrl ? (
                          <a href={`http://localhost:5001${req.imageUrl}`} target="_blank" rel="noreferrer">
                            <img src={`http://localhost:5001${req.imageUrl}`} alt="Defect" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          </a>
                        ) : '-'}
                      </td>
                      <td style={styles.td}>
                        <select name="status" value={editForm.status} onChange={handleChange} style={styles.input}>
                          <option value="requested">Requested</option>
                          <option value="scheduled">Scheduled</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="canceled">Canceled</option>
                        </select>
                      </td>
                      <td style={styles.td}>
                        <input name="technician" value={editForm.technician} onChange={handleChange} placeholder="Technician Name" style={styles.input} />
                      </td>
                      <td style={styles.td}>
                        <input type="date" name="scheduledDate" value={editForm.scheduledDate} onChange={handleChange} style={styles.input} />
                      </td>
                      <td style={styles.td}>
                        <div style={styles.actionGroup}>
                          <button onClick={() => handleSave(req._id)} style={styles.saveBtn}>Save</button>
                          <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // View Mode
                    <>
                      <td style={styles.td}><strong>{req.asset?.name || 'Unknown'}</strong></td>
                      <td style={styles.td}>{req.requestedBy?.name || 'Unknown'}</td>
                      <td style={styles.td}>
                        {req.imageUrl ? (
                          <a href={`http://localhost:5001${req.imageUrl}`} target="_blank" rel="noreferrer">
                            <img src={`http://localhost:5001${req.imageUrl}`} alt="Defect" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          </a>
                        ) : '-'}
                      </td>
                      <td style={styles.td}>
                        <span style={{...styles.badge, backgroundColor: getStatusColor(req.status)}}>{req.status}</span>
                      </td>
                      <td style={styles.td}>{req.technician || '-'}</td>
                      <td style={styles.td}>{req.scheduledDate ? new Date(req.scheduledDate).toLocaleDateString() : '-'}</td>
                      <td style={styles.td}>
                        <button onClick={() => handleEditClick(req)} style={styles.editBtn}>Edit</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const getStatusColor = (status) => {
  switch(status) {
    case 'completed': return '#28a745';
    case 'scheduled': return '#17a2b8';
    case 'in_progress': return '#ffc107';
    case 'canceled': return '#dc3545';
    default: return '#6c757d'; // requested
  }
};

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f8f9fa',
    flex: 1,
    minHeight: '100%'
  },
  center: {
    padding: '40px',
    textAlign: 'center',
    color: '#666'
  },
  header: {
    marginBottom: '25px'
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
  error: {
    padding: '12px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  msg: {
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    fontWeight: 'bold'
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#999',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '700px'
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
    borderBottom: '1px solid #eee'
  },
  td: {
    padding: '15px',
    fontSize: '14px',
    color: '#333',
    verticalAlign: 'middle'
  },
  input: {
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    width: '100%',
    boxSizing: 'border-box'
  },
  badge: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white'
  },
  actionGroup: {
    display: 'flex',
    gap: '8px'
  },
  editBtn: {
    padding: '6px 12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  },
  saveBtn: {
    padding: '6px 12px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  },
  cancelBtn: {
    padding: '6px 12px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  }
};
