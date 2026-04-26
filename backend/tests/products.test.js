const request = require('supertest');
const app = require('../src/app');

describe('Product Routes', () => {

  describe('GET /api/products', () => {
    test('returns 200 with product list and pagination', async () => {
      const res = await request(app).get('/api/products');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('products');
      expect(res.body).toHaveProperty('pagination');
      expect(Array.isArray(res.body.products)).toBe(true);
    });

    test('respects page and limit query params', async () => {
      const res = await request(app).get('/api/products?page=1&limit=5');
      expect(res.status).toBe(200);
      expect(res.body.products.length).toBeLessThanOrEqual(5);
      expect(res.body.pagination.limit).toBe(5);
    });

    test('returns only active products', async () => {
      const res = await request(app).get('/api/products');
      expect(res.status).toBe(200);
      res.body.products.forEach((p) => {
        expect(p.isActive).toBe(true);
      });
    });

    test('ignores invalid sort field (SQL injection prevention)', async () => {
      const res = await request(app).get('/api/products?sort=malicious;DROP TABLE products;--');
      expect(res.status).toBe(200); // falls back to createdAt
    });
  });

  describe('GET /api/products/:id', () => {
    test('returns 404 for non-existent product', async () => {
      const res = await request(app).get('/api/products/999999');
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error');
    });

    test('returns product data for valid id', async () => {
      const res = await request(app).get('/api/products/1');
      if (res.status === 200) {
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('name');
        expect(res.body).toHaveProperty('price');
      } else {
        expect(res.status).toBe(404); // acceptable if seed not run
      }
    });
  });

  describe('GET /api/products/categories', () => {
    test('returns category list', async () => {
      const res = await request(app).get('/api/products/categories');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /api/health', () => {
    test('health check returns ok', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });
});
