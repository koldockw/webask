function validateProfile(req, res, next) {
  const requiredFields = ['name', 'email', 'professionalTitle', 'biography'];

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      error: 'Request body must be a JSON object'
    });
  }

  const missingFields = requiredFields.filter((field) => {
    return typeof req.body[field] !== 'string' || req.body[field].trim() === '';
  });

  if (missingFields.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'All profile fields are required',
      missingFields
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(req.body.email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address'
    });
  }

  req.body = {
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    professionalTitle: req.body.professionalTitle.trim(),
    biography: req.body.biography.trim()
  };

  next();
}

module.exports = validateProfile;
