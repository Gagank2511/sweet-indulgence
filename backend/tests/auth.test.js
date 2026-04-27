const request = require('supertest');
const app = require('../src/app');

describe('Auth Routes', () => {

  describe('POST /api/auth/register', () => {
    test('rejects request with missing fields', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ email: 'test@example.com' });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('errors');
    });

    test('rejects weak password (too short)', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'test@example.com', password: 'abc' });
      expect(res.status).toBe(400);
      expect(res.body.errors[0].msg).toMatch(/8 characters/);
    });

    test('rejects password with no uppercase letter', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'test@example.com', password: 'alllowercase1' });
      expect(res.status).toBe(400);
    });

    test('rejects password with no number', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'test@example.com', password: 'NoNumberHere' });
      expect(res.status).toBe(400);
    });

    test('rejects invalid email format', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'not-an-email', password: 'ValidPass1' });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    test('rejects invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nobody@example.com', password: 'WrongPass1' });
      expect(res.status).toBe(401);
    });

    test('returns same error message for wrong email and wrong password (no enumeration)', async () => {
      const wrongEmail = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nobody@example.com', password: 'WrongPass1' });

      const wrongPassword = await request(app)
        .post('/api/auth/login')
        .send({ email: 'owner@sweetindulgence.com', password: 'TotallyWrong1' });

      expect(wrongEmail.body.error).toBe('Invalid credentials');
      expect(wrongPassword.body.error).toBe('Invalid credentials');
    });

    test('rejects missing email', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ password: 'SomePass1' });
      expect(res.status).toBe(400);
    });

    test('rejects missing password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com' });
      expect(res.status).toBe(400);
    });
  });
});
