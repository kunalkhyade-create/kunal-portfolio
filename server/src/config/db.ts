import mongoose from 'mongoose';
import { ENV } from './env.js';

let mongodInstance: any = null;

export const connectDB = async (): Promise<void> => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return;
    }

    mongoose.set('strictQuery', true);
    
    // Attempt connecting to the configured URI
    try {
      await mongoose.connect(ENV.MONGODB_URI, {
        serverSelectionTimeoutMS: 2000,
      });
      console.log(`[Database] Connected to MongoDB at: ${ENV.MONGODB_URI}`);
      return;
    } catch (primaryErr: any) {
      if (ENV.NODE_ENV === 'production') {
        throw primaryErr;
      }
      console.warn(`[Database] Primary MongoDB connection failed (${primaryErr.message}).`);
      console.log(`[Database] Spinning up in-memory MongoDB instance for local development...`);
      
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      mongodInstance = await MongoMemoryServer.create();
      const memoryUri = mongodInstance.getUri();
      
      await mongoose.connect(memoryUri);
      console.log(`[Database] Connected to in-memory MongoDB at: ${memoryUri}`);
    }
  } catch (error: any) {
    console.error(`[Database Error] Could not connect to any MongoDB instance:`, error.message);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    if (mongodInstance) {
      await mongodInstance.stop();
    }
  } catch (error) {
    console.error('Error disconnecting MongoDB:', error);
  }
};
