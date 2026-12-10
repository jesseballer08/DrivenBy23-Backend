import express from 'express';
import cors from 'cors';

const app = express();

// CORS: laat de frontend (op een andere URL) de API aanroepen
app.use(cors());

// Lees JSON uit de body van een request (nodig voor POST later)
app.use(express.json());

// Test-endpoint: controleert of de API werkt
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    data: { message: 'Driven by 23 API werkt' },
  });
});

// 404: de gevraagde route bestaat niet (JSend: fail)
app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    data: { route: `${req.method} ${req.originalUrl} bestaat niet` },
  });
});

// 500: onverwachte fout in de server (JSend: error)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Er ging iets mis op de server',
  });
});

export default app;