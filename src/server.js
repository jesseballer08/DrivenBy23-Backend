import 'dotenv/config';
import app from './app.js';
import { connectDB } from './db.js';

// De poort komt uit .env. Op Render wordt PORT automatisch ingevuld.
const PORT = process.env.PORT || 3000;

try {
  // Eerst verbinden met de database, daarna pas de server starten
  await connectDB(process.env.MONGODB_URI);

  app.listen(PORT, () => {
    console.log(`Server draait op http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('De server kon niet starten:', error.message);
  process.exit(1);
}