import mongoose from 'mongoose';

const RETRIES = 10;

export async function connectDb(uri) {
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log('Connected to MongoDB');
      return;
    } catch (err) {
      console.warn(`MongoDB connection attempt ${attempt}/${RETRIES} failed: ${err.message}`);
      if (attempt === RETRIES) throw err;
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}
