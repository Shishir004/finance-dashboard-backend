const userService = require('../services/user.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getAllUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers(req.query);
  res.status(200).json(new ApiResponse(200, result, 'Users fetched.'));
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json(new ApiResponse(200, user, 'User fetched.'));
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.updateUserStatus(
    req.params.id,
    req.body.status,
    req.user._id
  );
  res.status(200).json(new ApiResponse(200, user, 'User status updated.'));
});

const updateUserRole = asyncHandler(async (req, res) => {
  const user = await userService.updateUserRole(
    req.params.id,
    req.body.role,
    req.user._id
  );
  res.status(200).json(new ApiResponse(200, user, 'User role updated.'));
});

const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id, req.user._id);
  res.status(200).json(new ApiResponse(200, null, 'User deleted.'));
});

module.exports = { getAllUsers, getUserById, updateUserStatus, updateUserRole, deleteUser };
