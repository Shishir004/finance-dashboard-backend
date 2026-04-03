const recordService = require('../services/record.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createRecord = asyncHandler(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user._id);
  res.status(201).json(new ApiResponse(201, record, 'Record created.'));
});

const getRecords = asyncHandler(async (req, res) => {
  const result = await recordService.getRecords(req.query);
  res.status(200).json(new ApiResponse(200, result, 'Records fetched.'));
});

const getRecordById = asyncHandler(async (req, res) => {
  const record = await recordService.getRecordById(req.params.id);
  res.status(200).json(new ApiResponse(200, record, 'Record fetched.'));
});

const updateRecord = asyncHandler(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, record, 'Record updated.'));
});

const deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Record deleted.'));
});

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };
