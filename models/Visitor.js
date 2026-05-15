const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    visitorId: {
      type: String,
      unique: true
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Please provide a phone number'],
    },
    purpose: {
      type: String,
      required: [true, 'Please provide a purpose for the visit'],
    },
    host: {
      type: String,
      required: [true, 'Please provide the name of the host'],
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'checked-out'],
      default: 'pending',
    },
    checkInTime: {
      type: Date,
    },
    checkOutTime: {
      type: Date,
      default: null,
    },
    photo: {
      type: String,
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    feedback: {
      type: String,
      default: null,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
      }
    }
  }
);

const Visitor = mongoose.model('Visitor', visitorSchema);

module.exports = Visitor;
