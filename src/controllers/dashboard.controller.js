const dashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getSummary = asyncHandler(async (req, res) => {
  const data = await dashboardService.getSummary();
  res.status(200).json(new ApiResponse(200, data, 'Dashboard summary fetched.'));
});

const getCategoryTotals = asyncHandler(async (req, res) => {
  const data = await dashboardService.getCategoryTotals();
  res.status(200).json(new ApiResponse(200, data, 'Category totals fetched.'));
});

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const months = parseInt(req.query.months) || 12;
  const data = await dashboardService.getMonthlyTrends(months);
  res.status(200).json(new ApiResponse(200, data, 'Monthly trends fetched.'));
});

const getRecentTransactions = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const data = await dashboardService.getRecentTransactions(limit);
  res.status(200).json(new ApiResponse(200, data, 'Recent transactions fetched.'));
});

module.exports = { getSummary, getCategoryTotals, getMonthlyTrends, getRecentTransactions };
