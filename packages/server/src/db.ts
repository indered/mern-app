import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-app';

  try {
    await mongoose.connect(mongoUri);
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

export default mongoose;
