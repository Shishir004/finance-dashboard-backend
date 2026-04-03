const express = require('express');
const router = express.Router();

const recordController = require('../controllers/record.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/rbac.middleware');
const { validate } = require('../middleware/validate.middleware');
const { createRecordSchema, updateRecordSchema, recordFilterSchema } = require('../validators/record.validator');
const { PERMISSIONS } = require('../constants/roles');

// All record routes require authentication
router.use(authenticate);

router
  .route('/')
  .get(
    authorize(PERMISSIONS.READ_RECORDS),
    validate(recordFilterSchema, 'query'),
    recordController.getRecords
  )
  .post(
    authorize(PERMISSIONS.CREATE_RECORDS),
    validate(createRecordSchema),
    recordController.createRecord
  );

router
  .route('/:id')
  .get(authorize(PERMISSIONS.READ_RECORDS),   recordController.getRecordById)
  .put(
    authorize(PERMISSIONS.UPDATE_RECORDS),
    validate(updateRecordSchema),
    recordController.updateRecord
  )
  .delete(authorize(PERMISSIONS.DELETE_RECORDS), recordController.deleteRecord);

module.exports = router;
