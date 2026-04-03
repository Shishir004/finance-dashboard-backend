const { Record } = require('../models/Record.model');
const ApiError = require('../utils/ApiError');

// ─── Build a MongoDB filter object from query params ─────────────────────────
const buildFilter = ({ type, category, startDate, endDate }) => {
  const filter = {};

  if (type) filter.type = type;
  if (category) filter.category = category;

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  return filter;
};

const createRecord = async (data, userId) => {
  const record = await Record.create({ ...data, createdBy: userId });
  return record.populate('createdBy', 'name email');
};

const getRecords = async (queryParams) => {
  const { page, limit, sortBy, sortOrder, ...filterParams } = queryParams;

  const filter = buildFilter(filterParams);
  const skip = (page - 1) * limit;
  const sortDir = sortOrder === 'asc' ? 1 : -1;

  const [records, total] = await Promise.all([
    Record.find(filter)
      .populate('createdBy', 'name email')
      .sort({ [sortBy]: sortDir })
      .skip(skip)
      .limit(limit)
      .lean(),
    Record.countDocuments(filter),
  ]);

  return {
    records,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  };
};

const getRecordById = async (id) => {
  const record = await Record.findById(id).populate('createdBy', 'name email');
  if (!record) throw new ApiError(404, 'Record not found.');
  return record;
};

const updateRecord = async (id, data) => {
  const record = await Record.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  ).populate('createdBy', 'name email');

  if (!record) throw new ApiError(404, 'Record not found.');
  return record;
};

const deleteRecord = async (id) => {
  const record = await Record.findByIdAndDelete(id);
  if (!record) throw new ApiError(404, 'Record not found.');
  return record;
};

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };
