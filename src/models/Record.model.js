const mongoose = require('mongoose');

const CATEGORIES = [
  'salary',
  'freelance',
  'investment',
  'rent',
  'food',
  'transport',
  'utilities',
  'healthcare',
  'entertainment',
  'education',
  'other',
];

const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    type: {
      type: String,
      enum: {
        values: ['income', 'expense'],
        message: 'Type must be either income or expense',
      },
      required: [true, 'Type is required'],
    },
    category: {
      type: String,
      enum: {
        values: CATEGORIES,
        message: `Category must be one of: ${CATEGORIES.join(', ')}`,
      },
      required: [true, 'Category is required'],
      lowercase: true,
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Record must belong to a user'],
    },
  },
  {
    timestamps: true,
  }
);

// ─── Compound indexes for dashboard aggregation performance ──────────────────
// These are the fields we GROUP BY and FILTER on in aggregation pipelines
recordSchema.index({ type: 1, date: -1 });
recordSchema.index({ category: 1, type: 1 });
recordSchema.index({ date: -1 }); // For sorting recent transactions
recordSchema.index({ createdBy: 1, date: -1 });

const Record = mongoose.model('Record', recordSchema);

module.exports = { Record, CATEGORIES };
