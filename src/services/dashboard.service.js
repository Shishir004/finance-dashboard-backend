const { Record } = require('../models/Record.model');

/**
 * All dashboard data comes from MongoDB aggregation pipelines.
 * We let the database do the math — no JS loops over large datasets.
 */

// ─── Summary: total income, expense, and net balance ─────────────────────────
const getSummary = async () => {
  const result = await Record.aggregate([
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  const summary = { income: 0, expense: 0, incomeCount: 0, expenseCount: 0 };

  result.forEach(({ _id, total, count }) => {
    if (_id === 'income') {
      summary.income = total;
      summary.incomeCount = count;
    } else {
      summary.expense = total;
      summary.expenseCount = count;
    }
  });

  summary.netBalance = summary.income - summary.expense;
  summary.totalRecords = summary.incomeCount + summary.expenseCount;

  return summary;
};

// ─── Category-wise totals (income + expense per category) ────────────────────
const getCategoryTotals = async () => {
  return Record.aggregate([
    {
      $group: {
        _id: { category: '$category', type: '$type' },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: '$_id.category',
        breakdown: {
          $push: { type: '$_id.type', total: '$total', count: '$count' },
        },
        grandTotal: { $sum: '$total' },
      },
    },
    { $sort: { grandTotal: -1 } },
    {
      $project: {
        _id: 0,
        category: '$_id',
        breakdown: 1,
        grandTotal: 1,
      },
    },
  ]);
};

// ─── Monthly trends for the past N months ────────────────────────────────────
const getMonthlyTrends = async (months = 12) => {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);
  startDate.setDate(1);
  startDate.setHours(0, 0, 0, 0);

  return Record.aggregate([
    { $match: { date: { $gte: startDate } } },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: { year: '$_id.year', month: '$_id.month' },
        data: {
          $push: { type: '$_id.type', total: '$total', count: '$count' },
        },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        data: 1,
      },
    },
  ]);
};

// ─── Recent transactions ──────────────────────────────────────────────────────
const getRecentTransactions = async (limit = 10) => {
  return Record.find()
    .populate('createdBy', 'name email')
    .sort({ date: -1 })
    .limit(limit)
    .lean();
};

module.exports = { getSummary, getCategoryTotals, getMonthlyTrends, getRecentTransactions };
