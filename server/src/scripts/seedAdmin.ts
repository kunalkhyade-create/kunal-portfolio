import { connectDB, disconnectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { ENV } from '../config/env.js';

const provisionAdmin = async () => {
  try {
    console.log('[Admin Bootstrap] Connecting to database...');
    await connectDB();

    const adminEmail = (process.argv[2] || ENV.ADMIN_EMAIL).toLowerCase();
    const adminPhone = process.argv[3] || ENV.ADMIN_PHONE;

    let user = await User.findOne({
      $or: [{ email: adminEmail }, { phoneNumber: adminPhone }],
    });

    if (user) {
      user.role = 'ADMIN';
      if (!user.email) user.email = adminEmail;
      if (!user.phoneNumber) user.phoneNumber = adminPhone;
      await user.save();
      console.log(`[Admin Bootstrap] Successfully elevated existing user to ADMIN: ${user.name} (${user.email || user.phoneNumber})`);
    } else {
      user = await User.create({
        name: 'Kunal Khyade (Admin)',
        email: adminEmail,
        phoneNumber: adminPhone,
        role: 'ADMIN',
        authProvider: 'google',
      });
      console.log(`[Admin Bootstrap] Successfully provisioned new ADMIN user: ${user.name} (${adminEmail})`);
    }

    await disconnectDB();
    console.log('[Admin Bootstrap] Operation completed successfully.');
    process.exit(0);
  } catch (error: any) {
    console.error('[Admin Bootstrap Error] Could not provision admin user:', error.message);
    process.exit(1);
  }
};

provisionAdmin();
