import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const makePin = (color) => {
  const encoded = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='48' viewBox='0 0 32 48'>
      <path d='M16 0C9 0 3 6 3 13.5C3 23 16 48 16 48S29 23 29 13.5C29 6 23 0 16 0z' fill='${color}'/>
      <circle cx='16' cy='13' r='5' fill='white'/>
    </svg>`
  );
  return L.icon({
    iconUrl: `data:image/svg+xml,${encoded}`,
    iconSize: [32, 48],
    iconAnchor: [16, 48],
    popupAnchor: [0, -50],
  });
};

const BLUE_PIN = makePin('#5b9bd5');
const RED_PIN = makePin('#e53935');

function MapView({ teacher, onBack }) {
  const [locations, setLocations] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [farStudents, setFarStudents] = useState([]);
  const farStudentIds = useRef(new Set());
  const distanceMap = useRef(new Map());

  const fetchLocations = async () => {
    try {
      const res = await axios.get('/api/locations');
      setLocations(res.data || []);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Failed to fetch locations:', err);
    }
  };

  const fetchFarStudents = async () => {
    if (!teacher?.ID) return;
    try {
      const res = await axios.get(`/api/locations/far/${teacher.ID}`);
      const data = res.data || [];
      setFarStudents(data);
      farStudentIds.current = new Set(data.map(s => s.student_id));
      const m = new Map();
      data.forEach(s => m.set(s.student_id, s.distance_km));
      distanceMap.current = m;
    } catch (err) {
      console.error('Failed to fetch far students:', err);
    }
  };

  useEffect(() => {
    fetchLocations();
    fetchFarStudents();
    const locInterval = setInterval(fetchLocations, 10000);
    const farInterval = setInterval(fetchFarStudents, 30000);
    return () => {
      clearInterval(locInterval);
      clearInterval(farInterval);
    };
  }, [teacher]);

  return (
    <div>
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← חזור</button>
  <p className="section-title">מפה חיה</p>
        {lastUpdated && (
          <span style={{ fontSize: '13px', color: '#888', marginLeft: 'auto' }}>
            עודכן לאחרונה: {lastUpdated}
          </span>
        )}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <MapContainer
          center={[31.7683, 35.2137]}
          zoom={13}
          style={{ height: '500px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {locations.map(s => {
            const isFar = farStudentIds.current.has(s.student_id);
            return (
              <Marker
                key={s.student_id}
                position={[s.latitude, s.longitude]}
                icon={isFar ? RED_PIN : BLUE_PIN}
              >
                <Popup>
                  <strong>{s.FirstName} {s.LastName}</strong><br />
                  כיתה: {s.Class}<br />
                  ת"ז: {s.student_id}<br />
                  עודכן לאחרונה: {new Date(s.recorded_at).toLocaleTimeString()}
                  {isFar && (
                    <><br /><span style={{ color: 'red' }}>
                      ⚠ {distanceMap.current.get(s.student_id)?.toFixed(2)} ק"מ
                    </span></>
                  )}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {farStudents.length > 0 && (
        <div className="card" style={{ marginTop: '16px', borderLeft: '4px solid #e53935' }}>
          <h2 style={{ color: '#e53935', marginBottom: '12px' }}>התראה מרחק</h2>
          <div className="message error" style={{ marginBottom: '12px' }}>
            ⚠ {farStudents.length} תלמידות/ים נמצאו יותר מ-3 ק"מ מהמורה המחובר/ת
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: '16px' }}>
  <h2 style={{ marginBottom: '12px' }}>כל התלמידים</h2>
        <table>
          <thead>
            <tr><th>#</th><th>שם</th><th>כיתה</th><th>ת"ז</th><th>עודכן</th><th>מרחק</th></tr>
          </thead>
          <tbody>
            {locations.map((s, i) => {
              const isFar = farStudentIds.current.has(s.student_id);
              const dist = distanceMap.current.get(s.student_id);
              return (
                <tr key={s.student_id} style={isFar ? { background: '#fff0f0' } : {}}>
                  <td style={{ color: '#888' }}>{i + 1}</td>
                  <td style={isFar ? { color: 'red', fontWeight: 'bold' } : {}}>
                    {s.FirstName} {s.LastName}
                  </td>
                  <td>{s.Class}</td>
                  <td>{s.student_id}</td>
                  <td>{new Date(s.recorded_at).toLocaleTimeString()}</td>
                  <td style={isFar ? { color: 'red' } : { color: '#888' }}>
                    {dist != null ? `${dist.toFixed(2)} ק"מ` : '< 3 ק"מ'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MapView;