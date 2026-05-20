const request = require('supertest');
const mongoose = require('mongoose');
const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use('/api/beaches', require('../routes/beaches'));
app.use('/api/auth',    require('../routes/auth'));

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('GET /api/beaches', () => {
  test('returns array of beaches', async () => {
    const res = await request(app).get('/api/beaches');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('each beach has name and location', async () => {
    const res = await request(app).get('/api/beaches');
    res.body.forEach(beach => {
      expect(beach).toHaveProperty('name');
      expect(beach).toHaveProperty('location');
    });
  });
});

describe('POST /api/auth/signup', () => {
  test('creates a new user and returns token', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Test User',
        email: `test${Date.now()}@test.com`,
        password: 'test1234'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('name');
  });

  test('rejects duplicate email', async () => {
    const email = `dup${Date.now()}@test.com`;
    await request(app).post('/api/auth/signup')
      .send({ name: 'User1', email, password: 'pass123' });
    const res = await request(app).post('/api/auth/signup')
      .send({ name: 'User2', email, password: 'pass456' });
    expect(res.statusCode).toBe(400);
  });
});