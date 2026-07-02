import dns from 'dns';
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Windows/local DNS often fails SRV lookups for mongodb+srv:// URIs
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);

    if (error.message.includes('querySrv')) {
      console.error(
        'Tip: If SRV DNS keeps failing, use the standard connection string from MongoDB Atlas (Drivers -> "Standard connection string") instead of mongodb+srv://'
      );
    }

    process.exit(1);
  }
};

export default connectDB;
