const validateLocationBody = (req, res, next) => {
  const data = req.body;

  if (!data)
    return res.status(400).json({ error: 'בקשה ריקה - יש לכלול נתוני מיקום' });

  if (!('ID' in data) || data.ID === null || data.ID === undefined)
    return res.status(400).json({ error: 'שדה ID נדרש' });

  if (!data.Coordinates)
    return res.status(400).json({ error: 'שדה Coordinates נדרש' });

  const lat = data.Coordinates.Latitude;
  const lon = data.Coordinates.Longitude;
  if (!lat || !lon)
    return res.status(400).json({ error: 'Coordinates חייב לכלול Latitude ו-Longitude' });

  const hasLatParts = 'Degrees' in lat && 'Minutes' in lat && 'Seconds' in lat;
  const hasLonParts = 'Degrees' in lon && 'Minutes' in lon && 'Seconds' in lon;
  if (!hasLatParts || !hasLonParts)
    return res.status(400).json({ error: 'Latitude ו-Longitude חייבים לכלול Degrees, Minutes ו-Seconds' });

  if (!('Time' in data) || !data.Time)
    return res.status(400).json({ error: 'שדה Time נדרש' });
  const t = new Date(data.Time);
  if (Number.isNaN(t.getTime())) return res.status(400).json({ error: 'Time אינו תאריך תקף' });

  next();
};

module.exports = validateLocationBody;
