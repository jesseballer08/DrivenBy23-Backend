import { Router } from 'express';
import mongoose from 'mongoose';
import Message, { YEARS } from '../models/Message.js';

const router = Router();

const STANDAARD_LIMIT = 50;
const MAX_LIMIT = 100;

// GET /api/messages/stats: aantal boodschappen per kampioensjaar + totaal
router.get('/stats', async (req, res, next) => {
  try {
    // De database groepeert per jaar en telt hoeveel boodschappen er zijn
    const groepen = await Message.aggregate([
      { $group: { _id: '$year', aantal: { $sum: 1 } } },
    ]);

    // Elk kampioensjaar start op 0, zodat ook lege jaren in het antwoord staan
    const perJaar = {};
    for (const jaar of YEARS) {
      perJaar[jaar] = 0;
    }

    // De getelde aantallen invullen
    for (const groep of groepen) {
      if (groep._id in perJaar) {
        perJaar[groep._id] = groep.aantal;
      }
    }

    // Totaal van alle jaren samen
    const totaal = Object.values(perJaar).reduce((som, aantal) => som + aantal, 0);

    res.status(200).json({ status: 'success', data: { perJaar, totaal } });
  } catch (error) {
    next(error);
  }
});

// GET /api/messages/random: één willekeurige boodschap ophalen
// Optioneel: ?year=1991 (één kampioensjaar)
router.get('/random', async (req, res, next) => {
  try {
    const pipeline = [];

    if (req.query.year !== undefined) {
      const year = Number(req.query.year);
      if (!YEARS.includes(year)) {
        return res.status(400).json({
          status: 'fail',
          data: { year: 'Het jaar moet 1991, 1992, 1993, 1996, 1997 of 1998 zijn' },
        });
      }

      pipeline.push({ $match: { year } });
    }

    pipeline.push({ $sample: { size: 1 } });
    const [message] = await Message.aggregate(pipeline);

    res.status(200).json({ status: 'success', data: { message: message ?? null } });
  } catch (error) {
    next(error);
  }
});

// GET /api/messages: boodschappen ophalen, de nieuwste eerst
// Optioneel: ?year=1991 (één kampioensjaar) en ?limit=10 (aantal)
router.get('/', async (req, res, next) => {
  try {
    const fouten = {};
    const filter = {};
    let limit = STANDAARD_LIMIT;

    // year controleren: moet één van de kampioensjaren zijn
    if (req.query.year !== undefined) {
      const year = Number(req.query.year);
      if (YEARS.includes(year)) {
        filter.year = year;
      } else {
        fouten.year = 'Het jaar moet 1991, 1992, 1993, 1996, 1997 of 1998 zijn';
      }
    }

    // limit controleren: geheel getal van 1 tot 100
    if (req.query.limit !== undefined) {
      const gevraagd = Number(req.query.limit);
      if (Number.isInteger(gevraagd) && gevraagd >= 1 && gevraagd <= MAX_LIMIT) {
        limit = gevraagd;
      } else {
        fouten.limit = `De limit moet een geheel getal van 1 tot ${MAX_LIMIT} zijn`;
      }
    }

    // Foute query parameters: 400 met een melding per parameter
    if (Object.keys(fouten).length > 0) {
      return res.status(400).json({ status: 'fail', data: fouten });
    }

    const messages = await Message.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('text year createdAt');

    res.status(200).json({ status: 'success', data: { messages } });
  } catch (error) {
    next(error);
  }
});

// POST /api/messages: een nieuwe boodschap opslaan
router.post('/', async (req, res, next) => {
  try {
    // Alleen text en year overnemen, andere velden negeren we
    const { text, year } = req.body ?? {};
    const message = await Message.create({ text, year });

    res.status(201).json({ status: 'success', data: { message } });
  } catch (error) {
    // Foute invoer: 400 met de foutmelding per veld
    if (error instanceof mongoose.Error.ValidationError) {
      const fouten = {};
      for (const [veld, fout] of Object.entries(error.errors)) {
        fouten[veld] = fout.name === 'CastError'
          ? `${veld} heeft een ongeldig formaat`
          : fout.message;
      }
      return res.status(400).json({ status: 'fail', data: fouten });
    }

    // Andere fouten gaan naar de algemene foutafhandeling
    next(error);
  }
});

export default router;