const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Visitor = require('./models/Visitor');

dotenv.config();

const migrate = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const visitors = await Visitor.find({}).sort({ createdAt: 1 });
    console.log(`Found ${visitors.length} visitors to migrate.`);

    for (let i = 0; i < visitors.length; i++) {
      const visitor = visitors[i];
      const newId = `V${(i + 1).toString().padStart(2, '0')}`;
      visitor.visitorId = newId;
      await visitor.save();
      console.log(`Updated ${visitor.name}: ${newId}`);
    }

    console.log('Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

migrate();
