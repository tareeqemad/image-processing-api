import fs from 'fs/promises';
import { resizeImage, getThumbImagePath } from '../src/utilities/imageProcessor';

describe('imageProcessor utility', () => {
  const filename = 'fjord';
  const width = 250;
  const height = 250;

  const thumbPath = getThumbImagePath(filename, width, height);

  afterAll(async () => {
    // Clean up: delete the thumbnail after tests to keep the project clean
    try {
      await fs.unlink(thumbPath);
    } catch {
      // Ignore if file doesn't exist
    }
  });

  it('should create a resized image file', async () => {
    const resultPath = await resizeImage({ filename, width, height });
    const stats = await fs.stat(resultPath);
    expect(stats.isFile()).toBeTrue();
  });

  it('should throw error when input image does not exist', async () => {
    await expectAsync(
      resizeImage({ filename: 'does_not_exist', width, height }),
    ).toBeRejectedWithError('Input image does not exist');
  });

  it('should throw error when width/height are invalid', async () => {
    await expectAsync(resizeImage({ filename, width: 0, height: 100 })).toBeRejectedWithError(
      'Width and height must be positive numbers',
    );
  });
});
