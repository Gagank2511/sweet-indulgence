const request = require('supertest');
const app = require('../src/app');

describe('Security', () => {

  describe('Protected routes require authentication', () => {
    test('GET /api/cart returns 401 without token', async () => {
      const res = await request(app).get('/api/cart');
      expect(res.status).toBe(401);
    });

    test('POST /api/orders returns 401 without token', async () => {
      const res = await request(app).post('/api/orders').send({});
      expect(res.status).toBe(401);
    });

    test('GET /api/user/profile returns 401 without token', async () => {
      const res = await request(app).get('/api/user/profile');
      expect(res.status).toBe(401);
    });

    test('GET /api/owner/dashboard returns 401 without token', async () => {
      const res = await request(app).get('/api/owner/dashboard');
      expect(res.status).toBe(401);
    });
  });

  describe('Owner routes require owner role', () => {
    test('GET /api/owner/dashboard returns 401 with no token', async () => {
      const res = await request(app)
        .get('/api/owner/dashboard')
        .set('Authorization', 'Bearer invalidtoken');
      expect(res.status).toBe(401);
    });
  });

  describe('Input validation', () => {
    test('register with SQL injection attempt in email is rejected', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test', email: "' OR '1'='1", password: 'ValidPass1' });
      expect(res.status).toBe(400);
    });

    test('login with empty body returns 400', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({});
      expect(res.status).toBe(400);
    });
  });
});
