import { useState } from 'react';
import axios from 'axios';

function LoginPage({ onLogin }) {
  const [id, setId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.get(`/api/teachers/${id}`);
      if (res.data) {
        onLogin(res.data);
      }
    } catch {
      setError('לא נמצא/ה מורה עם תעודת זהות זו במערכת.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
  <div className="login-logo">טי</div>
  <h1>טיול שנתי</h1>
  <p className="login-subtitle">טיול לירושלים — פורטל מורים</p>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>מספר ת"ז</label>
            <input
              value={id}
              onChange={e => setId(e.target.value)}
              placeholder={'הכנס/י מספר ת"ז'}
              required
            />
          </div>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'בודק...' : 'התחבר'}
          </button>
        </form>
        {error && <div className="message error">{error}</div>}
      </div>
    </div>
  );
}

export default LoginPage;