import mongoose from 'mongoose';

// Maakt verbinding met MongoDB via de connectiestring uit .env
export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI ontbreekt. Voeg ze toe aan je .env-bestand.');
  }

  await mongoose.connect(uri);
  console.log(`Verbonden met MongoDB (database: ${mongoose.connection.name})`);
}