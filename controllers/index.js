import { getPcsoData } from './pcso.controller.js';
import { getBTCPrice } from './btc.controller.js';

export const getHome = (req, res) => {
    res.send('Welcome to the Node.js Web Application!');
};

export const getAbout = (req, res) => {
    res.send('This is the about page.');
};

// Export PCSO and BTC controller functions
export { getPcsoData, getBTCPrice };