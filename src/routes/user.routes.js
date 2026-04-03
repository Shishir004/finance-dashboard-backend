const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/rbac.middleware');
const { PERMISSIONS } = require('../constants/roles');

// All user management routes: must be authenticated + admin
router.use(authenticate);
router.use(authorize(PERMISSIONS.MANAGE_USERS));

router.get('/',                   userController.getAllUsers);
router.get('/:id',                userController.getUserById);
router.patch('/:id/status',       userController.updateUserStatus);
router.patch('/:id/role',         userController.updateUserRole);
router.delete('/:id',             userController.deleteUser);

module.exports = router;
