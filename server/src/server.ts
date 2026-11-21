import app from './app.js';
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';
import { seedDatabase } from './scripts/seed.js';

const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed baseline verified data if database is empty
    await seedDatabase(false);

    app.listen(ENV.PORT, () => {
      console.log(`=======================================================`);
      console.log(`  Kunal Khyade Portfolio Backend API Server Running`);
      console.log(`  Environment: ${ENV.NODE_ENV}`);
      console.log(`  Port:        ${ENV.PORT}`);
      console.log(`  API Base:    http://localhost:${ENV.PORT}/api`);
      console.log(`  Health:      http://localhost:${ENV.PORT}/api/health`);
      console.log(`=======================================================`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
