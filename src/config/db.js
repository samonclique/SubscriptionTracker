import mongoose from 'mongoose';
import {MONGO_URI} from './env.js';

const connectDB = async () => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');
        await session.commitTransaction();
    } catch (error) {
        await session.abortTransaction();
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    }
    finally {
        session.endSession();
    }
};
            
export default connectDB;