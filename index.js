// filepath: /my-node-webapp/my-node-webapp/src/index.js

import express from 'express';
import routes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/', routes);

const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000); // hard exit after 10s
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

