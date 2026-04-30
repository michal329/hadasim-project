import { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [teacher, setTeacher] = useState(null);

  return (
    <div className="app">
      {!teacher
        ? <LoginPage onLogin={setTeacher} />
        : <Dashboard teacher={teacher} onLogout={() => setTeacher(null)} />
      }
    </div>
  );
}

export default App;