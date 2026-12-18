import express from 'express';
import cors from 'cors';
import messagesRouter from './routes/messages.js';

const app = express();

// CORS: alleen onze eigen frontend mag de API gebruiken
// - lokaal tijdens het ontwikkelen (Vite draait op poort 5173)
// - online: de adressen uit FRONTEND_URL (komma-gescheiden)
const toegelatenAdressen = [
  'http://localhost:5173',
  ...(process.env.FRONTEND_URL ?? '')
    .split(',')
    .map((adres) => adres.trim().replace(/\/$/, ''))
    .filter(Boolean),
];

app.use(cors({ origin: toegelatenAdressen }));

// JSON in de body lezen
app.use(express.json());

// Health check: controleert of de API werkt (JSend: success)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    data: { message: 'Driven by 23 API werkt' },
  });
});

// Routes voor de boodschappen van bezoekers
app.use('/api/messages', messagesRouter);

// 404: de gevraagde route bestaat niet (JSend: fail)
app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    data: { route: `${req.method} ${req.originalUrl} bestaat niet` },
  });
});

// Foutafhandeling: ongeldige JSON (400) of onverwachte fout (500)
app.use((err, req, res, next) => {
  // Ongeldige JSON in de body: fout van de bezoeker (JSend: fail)
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'fail',
      data: { body: 'De body is geen geldige JSON' },
    });
  }

  // Onverwachte fout in de server (JSend: error)
  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Er ging iets mis op de server',
  });
});

export default app;