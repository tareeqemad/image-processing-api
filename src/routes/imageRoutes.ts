import express, { Request, Response } from 'express';
import path from 'path';
import { resizeImage } from '../utilities/imageProcessor';

const router = express.Router();

/**
 * GET /api/images?filename=fjord&width=200&height=200
 */
router.get('/', async (req: Request, res: Response): Promise<void> => {
  const filename = req.query.filename as string;
  const widthStr = req.query.width as string;
  const heightStr = req.query.height as string;

  try {
    if (!filename || filename.trim() === '') {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Missing or empty "filename" query parameter. Please provide a valid image filename.'
      });
      return;
    }

    if (!widthStr || !heightStr) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Missing "width" or "height" query parameters. Both are required.'
      });
      return;
    }

    const width = Number(widthStr);
    const height = Number(heightStr);

    if (Number.isNaN(width) || Number.isNaN(height)) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid dimensions. "width" and "height" must be valid positive numbers.'
      });
      return;
    }

    if (width <= 0 || height <= 0 || !Number.isInteger(width) || !Number.isInteger(height)) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Invalid dimensions. "width" and "height" must be positive integers.'
      });
      return;
    }

    const thumbPath = await resizeImage({ filename, width, height });

    // Send the processed image file
    res.status(200).sendFile(path.resolve(thumbPath));
  } catch (error) {
    const message = (error as Error).message;

    if (message === 'Input image does not exist') {
      const imageName = filename || 'unknown';
      res.status(404).json({
        error: 'Not Found',
        message: `Image "${imageName}" not found in the images/full directory.`
      });
      return;
    }

    console.error('Image processing error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'An unexpected error occurred while processing the image.'
    });
  }
});

export default router;
