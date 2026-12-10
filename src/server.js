import 'dotenv/config';
import app from './app.js';

// De poort komt uit .env. Op Render wordt PORT automatisch ingevuld.
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`);
});