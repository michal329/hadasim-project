const repo = require('../repositories/locationRepository');

const dmsToDecimal = (degrees, minutes, seconds) => {
  return parseFloat(degrees) + parseFloat(minutes) / 60 + parseFloat(seconds) / 3600;
};

const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; 
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const saveLocation = async (data) => {
  const nationalId = String(data.ID).padStart(9, '0');

  const latitude = dmsToDecimal(
    data.Coordinates.Latitude.Degrees,
    data.Coordinates.Latitude.Minutes,
    data.Coordinates.Latitude.Seconds
  );
  const longitude = dmsToDecimal(
    data.Coordinates.Longitude.Degrees,
    data.Coordinates.Longitude.Minutes,
    data.Coordinates.Longitude.Seconds
  );
  const recordedAt = new Date(data.Time);

  await repo.upsertLocation(nationalId, latitude, longitude, recordedAt);
};

const getAllStudentLocations = () => repo.getAllStudentLocations();
const getFarStudents = async (teacherId, allStudentLocations) => {
  const teacherLocation = await repo.getLatestLocationByUser(teacherId);
  if (!teacherLocation) throw new Error('Teacher location not found');

  const { latitude: tLat, longitude: tLon } = teacherLocation;

  return allStudentLocations
    .map((s) => ({
      ...s,
      distance_km: haversineDistance(tLat, tLon, s.latitude, s.longitude),
    }))
    .filter((s) => s.distance_km > 3);
};

module.exports = { saveLocation, getAllStudentLocations, getFarStudents };