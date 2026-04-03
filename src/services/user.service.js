const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

const getAllUsers = async ({ page = 1, limit = 10, role, status }) => {
  const filter = {};
  if (role) filter.role = role;
  if (status) filter.status = status;

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (id) => {
  const user = await User.findById(id).select('-password');
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const updateUserStatus = async (id, status, requestingUserId) => {
  if (id === requestingUserId.toString()) {
    throw new ApiError(400, 'You cannot change your own account status.');
  }

  const user = await User.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const updateUserRole = async (id, role, requestingUserId) => {
  if (id === requestingUserId.toString()) {
    throw new ApiError(400, 'You cannot change your own role.');
  }

  if (!Object.values(ROLES).includes(role)) {
    throw new ApiError(400, `Invalid role. Must be one of: ${Object.values(ROLES).join(', ')}`);
  }

  const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const deleteUser = async (id, requestingUserId) => {
  if (id === requestingUserId.toString()) {
    throw new ApiError(400, 'You cannot delete your own account.');
  }

  const user = await User.findByIdAndDelete(id);
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

module.exports = { getAllUsers, getUserById, updateUserStatus, updateUserRole, deleteUser };
