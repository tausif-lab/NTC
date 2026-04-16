import mongoose from 'mongoose';

export async function connect() {
  try {
    // Check if already connected
    if (mongoose.connection.readyState >= 1) {
      if (mongoose.connection.db) {
        console.log('Already connected to database:', mongoose.connection.db.databaseName);
      } else {
        console.log('Already connected to database, but db is undefined');
      }
      return;
    }

    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://Tausif:Tausifkhan@tausif.vwxb2hg.mongodb.net/?retryWrites=true&w=majority&appName=Tausif';
    
    console.log('Attempting to connect to MongoDB...');
    console.log('Connection string (sanitized):', mongoUri.replace(/:[^:@]+@/, ':****@'));
    
    await mongoose.connect(mongoUri);
    
    const connection = mongoose.connection;
    
    connection.on('connected', () => {
      console.log('✅ Database connected successfully');
      if (connection.db) {
        console.log('Database name:', connection.db.databaseName);
      } else {
        console.log('Database name is undefined');
      }
      console.log('Host:', connection.host);
    });
    
    connection.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

    
    connection.on('disconnected', () => {
      console.log('⚠️ Database disconnected');
    });
    
  } catch (error) {
    console.error('❌ Database connection error:', error);
  }
}

