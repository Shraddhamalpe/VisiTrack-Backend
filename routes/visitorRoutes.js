const express = require('express');
const router = express.Router();
const { 
  getVisitors,
  createVisitor, 
  updateVisitor,
  checkInVisitor,
  checkOutVisitor,
  getVisitorByLookup
} = require('../controllers/visitorController');

// Route for getting all visitors and creating a new visitor
router.route('/').get(getVisitors).post(createVisitor);

// Route for updating general visitor details and deleting a visitor
router.route('/:id').put(updateVisitor);

// Route for lookup by email, phone, or visitorId
router.route('/lookup/:query').get(getVisitorByLookup);

// Routes for check-in and check-out
router.route('/:id/checkin').put(checkInVisitor);
router.route('/:id/checkout').put(checkOutVisitor);

module.exports = router;
