import mongoose from 'mongoose';

// De zes kampioensjaren van Jordan met de Bulls
export const YEARS = [1991, 1992, 1993, 1996, 1997, 1998];

const messageSchema = new mongoose.Schema(
  {
    // Wat drijft de bezoeker? Eén zin, max 140 tekens
    text: {
      type: String,
      required: [true, 'Een boodschap is verplicht'],
      trim: true,
      maxlength: [140, 'Een boodschap mag maximaal 140 tekens lang zijn'],
    },
    // Het kampioensjaar dat de bezoeker koos
    year: {
      type: Number,
      required: [true, 'Een jaar is verplicht'],
      enum: {
        values: YEARS,
        message: 'Het jaar moet 1991, 1992, 1993, 1996, 1997 of 1998 zijn',
      },
    },
  },
  {
    // Voegt automatisch createdAt en updatedAt toe
    timestamps: true,
  }
);

export default mongoose.model('Message', messageSchema);