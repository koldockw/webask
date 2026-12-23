const profileModel = require('../models/profileModel');

function getProfiles(req, res) {
  res.status(200).json({
    success: true,
    count: profileModel.getAll().length,
    data: profileModel.getAll()
  });
}

function getProfile(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    const error = new Error('Profile ID must be a positive integer');
    error.status = 400;
    return next(error);
  }

  const profile = profileModel.getById(id);
  if (!profile) {
    const error = new Error('Profile not found');
    error.status = 404;
    return next(error);
  }

  res.status(200).json({ success: true, data: profile });
}

function createProfile(req, res) {
  const profile = profileModel.create(req.body);
  res.status(201).json({
    success: true,
    message: 'Profile created successfully',
    data: profile
  });
}

function updateProfile(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    const error = new Error('Profile ID must be a positive integer');
    error.status = 400;
    return next(error);
  }

  const profile = profileModel.update(id, req.body);
  if (!profile) {
    const error = new Error('Profile not found');
    error.status = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: profile
  });
}

function deleteProfile(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    const error = new Error('Profile ID must be a positive integer');
    error.status = 400;
    return next(error);
  }

  const profile = profileModel.remove(id);
  if (!profile) {
    const error = new Error('Profile not found');
    error.status = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    message: 'Profile deleted successfully',
    data: profile
  });
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};
