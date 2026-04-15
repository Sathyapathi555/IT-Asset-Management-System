// API utility for backend requests
const API_BASE = 'http://localhost:5001';

export async function apiRequest(path, options = {}) {
  try {
    console.log(`[API] ${options.method || 'GET'} ${API_BASE}${path}`);
    
    const headers = { 
      'Content-Type': 'application/json', 
      ...(options.headers || {}) 
    };

    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    // Add token from localStorage if available
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      console.log('[API] Token attached:', token.substring(0, 20) + '...');
    }
    
    const response = await fetch(`${API_BASE}${path}`, {
      credentials: 'include',
      headers,
      ...options,
    });

    let data;
    try {
      data = await response.json();
    } catch (parseErr) {
      console.error('[API Error] Failed to parse JSON response:', parseErr);
      const text = await response.text();
      console.error('[API Error] Raw response:', text);
      throw new Error('Invalid response from server: ' + text.substring(0, 100));
    }
    
    console.log(`[API] Status: ${response.status}`, 'Data:', data);
    
    if (!response.ok) {
      const errorMsg = data?.message || data?.error || `HTTP ${response.status}`;
      console.error(`[API Error] ${errorMsg}`);
      throw new Error(errorMsg);
    }
    
    console.log(`[API Success] ${response.status}`);
    return data;
  } catch (err) {
    console.error('[API Error] Full error:', err);
    if (err instanceof TypeError) {
      const msg = `Cannot connect to server at ${API_BASE}. Make sure the backend is running on port 5001.`;
      console.error('[Network Error]', msg);
      throw new Error(msg);
    }
    throw err;
  }
}
