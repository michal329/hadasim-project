import { useEffect, useState } from 'react';
import axios from 'axios';

function MyClass({ teacher, onBack }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/api/teachers/${teacher.ID}/students`)
      .then(res => setStudents(res.data))
      .catch(() => setError('שגיאה בטעינת התלמידים. אנא נסה/י שוב.'))
      .finally(() => setLoading(false));
  }, [teacher]);

  return (
    <div>
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← חזור</button>
        <p className="section-title">תלמידי כיתה {teacher.Class}</p>
      </div>
      <div className="card">
        {loading ? (
          <p>טוען...</p>
        ) : error ? (
          <div className="message error">{error}</div>
        ) : students.length === 0 ? (
          <p style={{ color: '#888' }}>עדיין אין תלמידים רשומים בכיתה זו.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>שם</th>
                <th>משפחה</th>
                <th>ת"ז</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.ID}>
                  <td style={{ color: '#888' }}>{i + 1}</td>
                  <td>{s.FirstName}</td>
                  <td>{s.LastName}</td>
                  <td>{s.ID}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MyClass;