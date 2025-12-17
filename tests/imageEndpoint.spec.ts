import supertest from 'supertest';
import app from '../src/server';

const request = supertest(app);

describe('GET /api/images endpoint', () => {
  it('should return 200 for valid query parameters', async () => {
    const response = await request.get('/api/images?filename=fjord&width=200&height=200');
    expect(response.status).toBe(200);
  });

  it('should return 400 if filename is missing', async () => {
    const response = await request.get('/api/images?width=200&height=200');
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Bad Request');
    expect(response.body.message).toContain('filename');
  });

  it('should return 400 if width/height are invalid', async () => {
    const response = await request.get('/api/images?filename=fjord&width=-100&height=0');
    expect(response.status).toBe(400);
  });

  it('should return 404 if image does not exist', async () => {
    const response = await request.get('/api/images?filename=notExists&width=200&height=200');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Not Found');
    expect(response.body.message).toContain('not found');
  });
});
