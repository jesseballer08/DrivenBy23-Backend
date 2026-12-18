import { Router } from 'express';
import mongoose from 'mongoose';
import Message from '../models/Message.js';

const router = Router();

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