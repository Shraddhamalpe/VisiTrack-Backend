const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Visitor = require('./models/Visitor');

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

const seedVisitors = [
  { name: "Rahul Sharma", phone: "+91 98765 43210", email: "rahul@email.com", purpose: "Meeting", host: "Priya Patel", checkInTime: new Date(Date.now() - 2 * 3600000), checkOutTime: null, status: "active", photo: null },
  { name: "Anita Desai", phone: "+91 87654 32109", email: "anita@email.com", purpose: "Interview", host: "Amit Kumar", checkInTime: new Date(Date.now() - 4 * 3600000), checkOutTime: new Date(Date.now() - 1.5 * 3600000), status: "checked-out", photo: null },
  { name: "James Wilson", phone: "+1 555 012 3456", email: "james@email.com", purpose: "Delivery", host: "Sarah Chen", checkInTime: new Date(Date.now() - 1 * 3600000), checkOutTime: null, status: "active", photo: null },
  { name: "Maria Garcia", phone: "+1 555 987 6543", email: "maria@email.com", purpose: "Consultation", host: "David Lee", checkInTime: new Date(Date.now() - 5 * 3600000), checkOutTime: new Date(Date.now() - 3 * 3600000), status: "checked-out", photo: null },
  { name: "Chen Wei", phone: "+86 138 0013 8000", email: "chen@email.com", purpose: "Site Visit", host: "Priya Patel", checkInTime: new Date(Date.now() - 0.5 * 3600000), checkOutTime: null, status: "pending", photo: null },
];

const seedData = async () => {
  await connectDB();
  try {
    // Check if these already exist so we don't insert duplicate mock data
    const existingRahul = await Visitor.findOne({ name: "Rahul Sharma", host: "Priya Patel" });
    if (!existingRahul) {
       await Visitor.insertMany(seedVisitors);
       console.log('Old visitor data restored successfully!');
    } else {
       console.log('Data seems to already exist. Skipping seed.');
    }
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
