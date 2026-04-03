const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/rbac.middleware');
const { PERMISSIONS } = require('../constants/roles');

router.use(authenticate);

// All roles can read summary and recent transactions
router.get('/summary',             authorize(PERMISSIONS.READ_DASHBOARD),  dashboardController.getSummary);
router.get('/recent-transactions', authorize(PERMISSIONS.READ_DASHBOARD),  dashboardController.getRecentTransactions);

// Analytics endpoints restricted to analyst + admin
router.get('/category-totals',     authorize(PERMISSIONS.VIEW_ANALYTICS),  dashboardController.getCategoryTotals);
router.get('/monthly-trends',      authorize(PERMISSIONS.VIEW_ANALYTICS),  dashboardController.getMonthlyTrends);

module.exports = router;
