import express, { Application, Request, Response } from 'express';
import path from 'path';
import imageRouter from './routes/imageRoutes';

const app: Application = express();
const port = process.env.PORT || 3000;

app.use('/images', express.static(path.join(__dirname, '..', 'images')));

// API route for image processing
app.use('/api/images', imageRouter);

app.get('/', (_req: Request, res: Response): void => {
  res.send('Image Processing API is running');
});

app.listen(port, (): void => {
  console.log(`Server is running on http://localhost:${port}`);
});

export default app;
