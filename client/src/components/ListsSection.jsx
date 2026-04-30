import { useState } from 'react';
import axios from 'axios';

function ListsSection({ onBack }) {
  const [students, setStudents] = useState(null);
  const [teachers, setTeachers] = useState(null);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [teachersLoading, setTeachersLoading] = useState(false);
  const [studentsError, setStudentsError] = useState('');
  const [teachersError, setTeachersError] = useState('');

  const loadStudents = async () => {
    setStudentsLoading(true);
    setStudentsError('');
    try {
      const res = await axios.get('/api/students');
      setStudents(res.data);
    } catch {
      setStudentsError('שגיאה בטעינת התלמידים. אנא נסה/י שוב.');
    } finally {
      setStudentsLoading(false);
    }
  };

  const loadTeachers = async () => {
    setTeachersLoading(true);
    setTeachersError('');
    try {
      const res = await axios.get('/api/teachers');
      setTeachers(res.data);
    } catch {
      setTeachersError('שגיאה בטעינת המורים. אנא נסה/י שוב.');
    } finally {
      setTeachersLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← חזור</button>
        <p className="section-title">הצג הכל</p>
      </div>
      <div className="two-col">

        <div className="card">
          <h2>תלמידים</h2>
          <button className="btn" onClick={loadStudents} disabled={studentsLoading}>
            {studentsLoading ? 'טוען...' : 'טען תלמידים'}
          </button>
          {studentsError && <div className="message error">{studentsError}</div>}
          {students && !studentsError && (
            <table>
              <thead>
                <tr><th>#</th><th>שם</th><th>משפחה</th><th>ת"ז</th><th>כיתה</th></tr>
              </thead>
              <tbody>
                {students.length === 0
                  ? <tr><td colSpan="5">עדיין אין תלמידים</td></tr>
                  : students.map((s, i) => (
                    <tr key={s.ID}>
                      <td style={{ color: '#888' }}>{i + 1}</td>
                      <td>{s.FirstName}</td>
                      <td>{s.LastName}</td>
                      <td>{s.ID}</td>
                      <td>{s.Class}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <h2>מורים</h2>
          <button className="btn" onClick={loadTeachers} disabled={teachersLoading}>
            {teachersLoading ? 'טוען...' : 'טען מורים'}
          </button>
          {teachersError && <div className="message error">{teachersError}</div>}
          {teachers && !teachersError && (
            <table>
              <thead>
                <tr><th>#</th><th>שם</th><th>משפחה</th><th>ת"ז</th><th>כיתה</th></tr>
              </thead>
              <tbody>
                {teachers.length === 0
                  ? <tr><td colSpan="5">עדיין אין מורים</td></tr>
                  : teachers.map((t, i) => (
                    <tr key={t.ID}>
                      <td style={{ color: '#888' }}>{i + 1}</td>
                      <td>{t.FirstName}</td>
                      <td>{t.LastName}</td>
                      <td>{t.ID}</td>
                      <td>{t.Class}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default ListsSection;