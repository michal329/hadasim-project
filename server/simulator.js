const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const JERUSALEM_CENTER = { lat: 31.7683, lng: 35.2137 };

const randomOffset = () => (Math.random() - 0.5) * 0.05;

const decimalToDMS = (decimal) => {
  const degrees = Math.floor(decimal);
  const minutesFloat = (decimal - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = ((minutesFloat - minutes) * 60).toFixed(2);
  return { Degrees: String(degrees), Minutes: String(minutes), Seconds: String(seconds) };
};

const sendLocation = async (id, label) => {
  const lat = JERUSALEM_CENTER.lat + randomOffset();
  const lng = JERUSALEM_CENTER.lng + randomOffset();

  const payload = {
    ID: id,
    Coordinates: {
      Latitude: decimalToDMS(lat),
      Longitude: decimalToDMS(lng)
    },
    Time: new Date().toISOString()
  };

  try {
    await axios.post(`${BASE_URL}/api/locations`, payload);
    console.log(`📍 ${label} ${id}: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  } catch (err) {
    console.error(`❌ Failed for ${label} ${id}:`, err.message);
  }
};

const fetchAndSendAll = async () => {
  try {
    const [studentsRes, teachersRes] = await Promise.all([
      axios.get(`${BASE_URL}/api/students`),
      axios.get(`${BASE_URL}/api/teachers`)
    ]);

    const students = studentsRes.data;
    const teachers = teachersRes.data;

    console.log(`\n🔄 Sending locations for ${students.length} students and ${teachers.length} teachers...`);

    students.forEach(s => sendLocation(s.ID, 'student'));
    teachers.forEach(t => sendLocation(t.ID, 'teacher'));

  } catch (err) {
    console.error('❌ Failed to fetch from server:', err.message);
  }
};

const runSimulator = async () => {
  console.log('🚀 Simulator started — updating every 10 seconds...');
  await fetchAndSendAll();
  setInterval(fetchAndSendAll, 10000);
};

runSimulator();