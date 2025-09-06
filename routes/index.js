import express from 'express';
import { getHome, getAbout, getPcsoData, getBTCPrice } from '../controllers/index.js';

const router = express.Router();

// Define routes
router.get('/', getHome);
router.get('/about', getAbout);
router.get('/pcso', getPcsoData);
router.get('/btc', getBTCPrice);

export default router;