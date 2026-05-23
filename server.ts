import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import router from './server/routes';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable Cross-Origin Resource Sharing (CORS)
  app.use(cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Middleware for decoding incoming payloads
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API router registry
  app.use('/api', router);

  // Serve static assets / handle Vite middleware compilation
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Fallback for API 404
  app.use('/api/*', (req, res) => {
    res.status(404).json({ message: 'API endpoint not found.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server starting in ${isProd ? 'production' : 'development'} mode...`);
    console.log(`SmartCart E-Commerce Platform live at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Fatal dev server crash:', error);
});
