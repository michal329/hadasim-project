import { useState } from 'react';
import RegisterSection from './RegisterSection';
import MyClass from './MyClass';
import ListsSection from './ListsSection';
import SearchSection from './SearchSection';
import MapView from './MapView';

function Dashboard({ teacher, onLogout }) {
  const [page, setPage] = useState('home');

  const goHome = () => setPage('home');

  const navItems = [
    { key: 'register', label: 'רישום' },
    { key: 'myclass', label: 'הכיתה שלי' },
    { key: 'search', label: 'חיפוש לפי ת"ז' },
    { key: 'lists', label: 'הצג הכל' },
    { key: 'map', label: 'מפה חיה' },
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-left">
            <h1 onClick={goHome} style={{ cursor: 'pointer' }}>טיול שנתי</h1>
            <p>ברוך/ה הבא/ה, {teacher.FirstName} {teacher.LastName} · כיתה {teacher.Class}</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {page !== 'home' && (
              <button className="btn-home" onClick={goHome}>דף הבית</button>
            )}
            <button className="btn-logout" onClick={onLogout}>התנתק</button>
          </div>
        </div>
      </header>

      <nav className="nav">
        {navItems.map(item => (
          <button
            key={item.key}
            className={page === item.key ? 'active' : ''}
            onClick={() => setPage(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {page === 'home' && (
          <div>
            <p className="section-title">מה תרצה לעשות?</p>
            <div className="home-cards">
              <div className="home-card" onClick={() => setPage('register')}>
                <div className="home-icon">+</div>
                <h3>רישום</h3>
                <p>הוספת תלמיד/מורה חדש</p>
              </div>
              <div className="home-card" onClick={() => setPage('myclass')}>
                <div className="home-icon">★</div>
                <h3>הכיתה שלי</h3>
                <p>תלמידי כיתה {teacher.Class}</p>
              </div>
              <div className="home-card" onClick={() => setPage('search')}>
                <div className="home-icon">?</div>
                <h3>חיפוש לפי ת"ז</h3>
                <p>חפש תלמיד או מורה</p>
              </div>
              <div className="home-card" onClick={() => setPage('lists')}>
                <div className="home-icon">≡</div>
                <h3>הצג הכל</h3>
                <p>צפה בכל התלמידים והמורים</p>
              </div>
              <div className="home-card" onClick={() => setPage('map')}>
                <div className="home-icon">⌖</div>
                <h3>מפה חיה</h3>
                <p>מעקב אחר מיקומי תלמידים</p>
              </div>
            </div>
          </div>
        )}
        {page === 'register' && <RegisterSection onBack={goHome} />}
        {page === 'myclass' && <MyClass teacher={teacher} onBack={goHome} />}
        {page === 'search' && <SearchSection onBack={goHome} />}
        {page === 'lists' && <ListsSection onBack={goHome} />}
  {page === 'map' && <MapView teacher={teacher} onBack={goHome} />}
      </main>
    </div>
  );
}

export default Dashboard;