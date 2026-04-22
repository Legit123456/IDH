import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Project from '../models/Project.js';
import Class from '../models/Class.js';
import Order from '../models/Order.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/idh');
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  await connectDB();

  try {
    await Order.deleteMany();
    await Class.deleteMany();
    await Project.deleteMany();
    await User.deleteMany();

    // Since we have a pre-save hook for password hashing, 
    // bulk creation with Mongoose `.create` will trigger the hook on each document!
    await User.create([
      {
        fullName: 'Admin User',
        email: 'admin@idh.com',
        password: 'password123',
        role: 'Admin'
      },
      {
        fullName: 'Test Client',
        email: 'client@example.com',
        password: 'password123',
        role: 'User'
      }
    ]);

    console.log('Users seeded');

    await Project.create([
      {
        title: 'E-commerce Platform',
        description: 'A full-stack nextjs e-commerce app.',
        category: 'Web Development'
      },
      {
        title: 'Mobile App',
        description: 'React Native app for fitness tracking.',
        category: 'Mobile Development'
      }
    ]);

    await Class.create([
      {
        title: 'Intro to MERN Stack',
        description: 'Learn how to build full-stack web apps.',
        date: new Date('2026-10-15'),
        price: 99.99
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
