import { useState } from 'react';
import axios from 'axios';

function SearchSection({ onBack }) {
  const [studentId, setStudentId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [studentResult, setStudentResult] = useState(null);
  const [teacherResult, setTeacherResult] = useState(null);
  const [studentError, setStudentError] = useState('');
  const [teacherError, setTeacherError] = useState('');

  const searchStudent = async (e) => {
    e.preventDefault();
    setStudentError('');
    setStudentResult(null);
    try {
      const res = await axios.get(`/api/students/${studentId}`);
      setStudentResult(res.data);
    } catch {
      setStudentError('לא נמצא/ה תלמיד/ה עם תעודת זהות זו במערכת.');
    }
  };

  const searchTeacher = async (e) => {
    e.preventDefault();
    setTeacherError('');
    setTeacherResult(null);
    try {
      const res = await axios.get(`/api/teachers/${teacherId}`);
      setTeacherResult(res.data);
    } catch {
      setTeacherError('לא נמצאה מורה עם תעודת זהות זו במערכת.');
    }
  };

  return (
    <div>
      <div className="page-header">
  <button className="btn-back" onClick={onBack}>← חזור</button>
  <p className="section-title">חיפוש לפי ת"ז</p>
      </div>
      <div className="two-col">
        <div className="card">
          <h2>חפש תלמיד</h2>
          <form onSubmit={searchStudent}>
            <div className="form-group">
              <label>ת"ז תלמיד</label>
              <input
                value={studentId}
                onChange={e => setStudentId(e.target.value)}
                placeholder={'הכנס/י ת"ז תלמיד'}
                required
              />
            </div>
            <button className="btn" type="submit">חפש</button>
          </form>
          {studentError && <div className="message error">{studentError}</div>}
          {studentResult && (
            <div className="result-box">
              <p>שם: <span>{studentResult.FirstName} {studentResult.LastName}</span></p>
              <p>ת"ז: <span>{studentResult.ID}</span></p>
              <p>כיתה: <span>{studentResult.Class}</span></p>
            </div>
          )}
        </div>

        <div className="card">
          <h2>חפש מורה</h2>
          <form onSubmit={searchTeacher}>
            <div className="form-group">
              <label>ת"ז מורה</label>
              <input
                value={teacherId}
                onChange={e => setTeacherId(e.target.value)}
                placeholder={'הכנס/י ת"ז מורה'}
                required
              />
            </div>
            <button className="btn" type="submit">חפש</button>
          </form>
          {teacherError && <div className="message error">{teacherError}</div>}
          {teacherResult && (
            <div className="result-box">
              <p>שם: <span>{teacherResult.FirstName} {teacherResult.LastName}</span></p>
              <p>ת"ז: <span>{teacherResult.ID}</span></p>
              <p>כיתה: <span>{teacherResult.Class}</span></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchSection;