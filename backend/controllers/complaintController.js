const Complaint = require('../models/Complaint');

// @desc    Raise a new complaint
// @route   POST /api/complaints
// @access  Private
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    let imageUrl = 'no-image.jpg';

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const complaint = await Complaint.create({
      user: req.user.id,
      title,
      description,
      category,
      imageUrl
    });

    res.status(201).json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all complaints (Admin view or User specific)
// @route   GET /api/complaints
// @access  Private
exports.getComplaints = async (req, res) => {
  try {
    let query;

    // If admin, return all complaints. If user, return only their complaints
    if (req.user.role === 'admin') {
      const match = {};
      if (req.query.status) match.status = req.query.status;
      if (req.query.category) match.category = req.query.category;
      
      query = Complaint.find(match).populate('user', 'name email');
    } else {
      query = Complaint.find({ user: req.user.id }).populate('user', 'name');
    }

    // Sort by newest first
    query = query.sort('-createdAt');

    const complaints = await query;

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private/Admin
exports.updateComplaintStatus = async (req, res) => {
  try {
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Ensure only admins can update status
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update status' });
    }

    complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
