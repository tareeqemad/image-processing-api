import path from 'path';
import fs from 'fs/promises';
import sharp from 'sharp';

export interface ResizeOptions {
  filename: string;
  width: number;
  height: number;
}

const imagesBaseDir = path.join(process.cwd(), 'images');
const fullDir = path.join(imagesBaseDir, 'full');
const thumbDir = path.join(imagesBaseDir, 'thumb');

export const getFullImagePath = (filename: string): string => path.join(fullDir, `${filename}.jpg`);

export const getThumbImagePath = (filename: string, width: number, height: number): string =>
  path.join(thumbDir, `${filename}_${width}x${height}.jpg`);

export const ensureThumbDirExists = async (): Promise<void> => {
  try {
    await fs.mkdir(thumbDir, { recursive: true });
  } catch (err) {
    // directory might already exist or cannot be created; ignore
    console.warn('ensureThumbDirExists: skipped creating thumb dir', err);
  }
};

export const imageExists = async (filePath: string): Promise<boolean> => {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
};

export const resizeImage = async (options: ResizeOptions): Promise<string> => {
  const { filename, width, height } = options;

  if (!filename) {
    throw new Error('Filename is required');
  }

  if (!width || !height || width <= 0 || height <= 0) {
    throw new Error('Width and height must be positive numbers');
  }

  const fullPath = getFullImagePath(filename);
  const thumbPath = getThumbImagePath(filename, width, height);

  const fullExists = await imageExists(fullPath);
  if (!fullExists) {
    throw new Error('Input image does not exist');
  }

  await ensureThumbDirExists();

  const thumbExists = await imageExists(thumbPath);
  if (thumbExists) {
    return thumbPath;
  }

  await sharp(fullPath).resize(width, height).toFormat('jpeg').toFile(thumbPath);

  return thumbPath;
};
