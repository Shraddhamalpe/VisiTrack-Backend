const Visitor = require('../models/Visitor');

// @desc    Get all visitors
// @route   GET /api/visitors
// @access  Public
const getVisitors = async (req, res) => {
  try {
    const visitors = await Visitor.find({}).sort({ visitorId: 1 });
    console.log(`Found ${visitors.length} visitors in DB`);
    res.status(200).json(visitors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch visitors', error: error.message });
  }
};

// @desc    Get visitor by email, phone, or visitorId
// @route   GET /api/visitors/lookup/:query
// @access  Public
const getVisitorByLookup = async (req, res) => {
  try {
    const { query } = req.params;
    const visitors = await Visitor.find({
      $or: [
        { email: { $regex: query, $options: 'i' } },
        { phone: { $regex: query, $options: 'i' } },
        { visitorId: { $regex: query, $options: 'i' } }
      ]
    }).sort({ createdAt: -1 });

    if (!visitors || visitors.length === 0) {
      return res.status(404).json({ message: 'No visits found for this identifier' });
    }

    res.status(200).json(visitors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to lookup visitor', error: error.message });
  }
};

// @desc    Create a new visitor
// @route   POST /api/visitors
// @access  Public
const createVisitor = async (req, res) => {
  try {
    const { name, email, phone, purpose, host, photo } = req.body;

    if (!name || !email || !phone || !purpose || !host) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const visitorCount = await Visitor.countDocuments();
    const visitorId = `V${(visitorCount + 1).toString().padStart(2, '0')}`;

    const newVisitor = new Visitor({
      name,
      visitorId,
      email,
      phone,
      purpose,
      host,
      photo: photo || null,
      status: 'pending',
      checkInTime: new Date(),
      checkOutTime: null
    });

    const savedVisitor = await newVisitor.save();
    res.status(201).json(savedVisitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create visitor', error: error.message });
  }
};

// @desc    Update visitor details
// @route   PUT /api/visitors/:id
// @access  Public
const updateVisitor = async (req, res) => {
  try {
    const { name, phone, email, purpose, host, feedback, rating } = req.body;
    const { id } = req.params;

    const visitor = await Visitor.findById(id);

    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    visitor.name = name || visitor.name;
    visitor.phone = phone || visitor.phone;
    visitor.email = email || visitor.email;
    visitor.purpose = purpose || visitor.purpose;
    visitor.host = host || visitor.host;
    
    if (feedback !== undefined) {
      visitor.feedback = feedback;
    }
    if (rating !== undefined) {
      visitor.rating = rating;
    }

    const updatedVisitor = await visitor.save();
    res.status(200).json(updatedVisitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update visitor', error: error.message });
  }
};

// @desc    Check-in visitor
// @route   PUT /api/visitors/:id/checkin
// @access  Public
const checkInVisitor = async (req, res) => {
  try {
    const { id } = req.params;

    const visitor = await Visitor.findById(id);

    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    visitor.status = 'active';
    visitor.checkInTime = new Date();

    const updatedVisitor = await visitor.save();
    res.status(200).json(updatedVisitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to check-in visitor', error: error.message });
  }
};

// @desc    Check-out visitor
// @route   PUT /api/visitors/:id/checkout
// @access  Public
const checkOutVisitor = async (req, res) => {
  try {
    const { id } = req.params;

    const visitor = await Visitor.findById(id);

    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    visitor.status = 'checked-out';
    visitor.checkOutTime = new Date();

    const updatedVisitor = await visitor.save();
    res.status(200).json(updatedVisitor);
  } catch (error) {
    res.status(500).json({ message: 'Failed to check-out visitor', error: error.message });
  }
};


module.exports = {
  getVisitors,
  createVisitor,
  updateVisitor,
  checkInVisitor,
  checkOutVisitor,
  getVisitorByLookup
};
