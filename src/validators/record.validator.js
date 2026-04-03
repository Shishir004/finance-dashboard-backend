const Joi = require('joi');
const { CATEGORIES } = require('../models/Record.model');

const createRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().valid(...CATEGORIES).required(),
  date: Joi.date().iso().max('now').default(() => new Date()),
  description: Joi.string().max(500).allow('', null),
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2),
  type: Joi.string().valid('income', 'expense'),
  category: Joi.string().valid(...CATEGORIES),
  date: Joi.date().iso().max('now'),
  description: Joi.string().max(500).allow('', null),
}).min(1); // At least one field required for update

const recordFilterSchema = Joi.object({
  type: Joi.string().valid('income', 'expense'),
  category: Joi.string().valid(...CATEGORIES),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sortBy: Joi.string().valid('date', 'amount', 'createdAt').default('date'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
});

module.exports = { createRecordSchema, updateRecordSchema, recordFilterSchema };
