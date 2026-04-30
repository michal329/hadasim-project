const validateUserBody = (req, res, next) => {
  const { firstName, lastName, id, className } = req.body;
  if (!firstName || !lastName || !id || !className)
    return res.status(400).json({ error: 'כל השדות נדרשים' });
  if (!/^\d{9}$/.test(String(id)))
    return res.status(400).json({ error: 'תעודת זהות חייבת להכיל בדיוק 9 ספרות' });
  next();
};

module.exports = validateUserBody;