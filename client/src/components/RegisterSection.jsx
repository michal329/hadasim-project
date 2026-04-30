import { useState } from 'react';
import axios from 'axios';

function StudentForm() {
  const [form, setForm] = useState({ firstName: '', lastName: '', id: '', className: '' });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/students', form);
      setMessage({ text: 'התלמיד נרשם בהצלחה!', type: 'success' });
      setForm({ firstName: '', lastName: '', id: '', className: '' });
    } catch (err) {
      const raw = err.response?.data?.error || err.message || '';
      const isDup = /primary key|duplicate key|violation of primary key|duplicate key value/i.test(raw);
      const friendly = isDup
        ? 'לא ניתן להוסיף משתמש — תעודת זהות זו כבר רשומה במערכת. אם זו טעות, אנא בדוק/י את המספר או פנה/י למנהל המערכת.'
        : (raw || 'אירעה שגיאה');
      setMessage({ text: friendly, type: 'error' });
    }
  };

  return (
    <div className="card">
  <h2>רישום תלמיד</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>שם פרטי</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>שם משפחה</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>מספר ת"ז</label>
          <input name="id" value={form.id} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>כיתה</label>
          <input name="className" value={form.className} onChange={handleChange} required />
        </div>
        <button className="btn" type="submit">הוסף תלמיד</button>
      </form>
      {message && <div className={`message ${message.type}`}>{message.text}</div>}
    </div>
  );
}

function TeacherForm() {
  const [form, setForm] = useState({ firstName: '', lastName: '', id: '', className: '' });
  const [message, setMessage] = useState(null);
  const [classWarning, setClassWarning] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const checkClass = async () => {
    if (!form.className) return;
    try {
      const res = await axios.get('/api/teachers');
      const taken = res.data.some(
        t => t.Class.trim().toLowerCase() === form.className.trim().toLowerCase()
      );
  setClassWarning(taken ? `לכיתה ${form.className} יש כבר מורה משוייך` : '');
    } catch {
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (classWarning) return;
    try {
      await axios.post('/api/teachers', form);
  setMessage({ text: 'המורה נרשם/ה בהצלחה!', type: 'success' });
      setForm({ firstName: '', lastName: '', id: '', className: '' });
      setClassWarning('');
    } catch (err) {
      const raw = err.response?.data?.error || err.message || '';
      const isDup = /primary key|duplicate key|violation of primary key|duplicate key value/i.test(raw);
      const friendly = isDup
        ? 'לא ניתן להוסיף משתמש — תעודת זהות זו כבר רשומה במערכת. אם זו טעות, אנא בדוק/י את המספר או פנה/י למנהל המערכת.'
        : (raw || 'אירעה שגיאה');
      setMessage({ text: friendly, type: 'error' });
    }
  };

  return (
    <div className="card">
  <h2>רישום מורה</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>שם פרטי</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>שם משפחה</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>מספר ת"ז</label>
          <input name="id" value={form.id} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>כיתה</label>
          <input
            name="className"
            value={form.className}
            onChange={handleChange}
            onBlur={checkClass}
            required
          />
          {classWarning && (
            <span style={{ color: 'red', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              ⚠ {classWarning}
            </span>
          )}
        </div>
        <button className="btn" type="submit" disabled={!!classWarning}>
          הוסף מורה
        </button>
      </form>
      {message && <div className={`message ${message.type}`}>{message.text}</div>}
    </div>
  );
}

function RegisterSection({ onBack }) {
  return (
    <div>
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← חזור</button>
        <p className="section-title">רישום</p>
      </div>
      <div className="two-col">
        <StudentForm />
        <TeacherForm />
      </div>
    </div>
  );
}

export default RegisterSection;