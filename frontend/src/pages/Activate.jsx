import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function Activate({ token }) {
  const [msg, setMsg] = useState('Activating...');

  useEffect(() => {
    apiRequest(`/api/auth/activate/${token}`)
      .then(res => setMsg(res.message))
      .catch(err => setMsg(err.message));
  }, [token]);

  return <div>{msg}</div>;
}
