import mongoose from 'mongoose';

export async function connectDB(): Promise<void> {
    try {
        const uri = process.env.MONGO_URI as string;

        console.log('MONGO_URI loaded:', !!process.env.MONGO_URI);
        console.log('MONGO_URI starts with:', process.env.MONGO_URI?.split('@')[1]);


        await mongoose.connect(uri);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB Connection Error: ', error);
        process.exit(1);
    }
}

