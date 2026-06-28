const request = require('supertest');

const app = require('../src/app');
const User = require('../src/models/User');

const registration = {
  firstName: 'Dana',
  lastName: 'Levi',
  id: '2001',
  email: 'DANA@EXAMPLE.COM',
  phone: '0501234567',
  password: 'password1'
};

describe('health and authentication', () => {
  test('returns API health', async () => {
    const response = await request(app).get('/api/health').expect(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('registers with normalized email, starting balance, JWT, and no password leak', async () => {
    const response = await request(app).post('/api/auth/register').send(registration).expect(201);
    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toMatchObject({ id: '2001', email: 'dana@example.com', balance: 1000 });
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
    const stored = await User.findOne({ id: '2001' }).select('+passwordHash');
    expect(stored.passwordHash).not.toBe(registration.password);
  });

  test('rejects duplicate ID, duplicate email, and reserved admin ID', async () => {
    await request(app).post('/api/auth/register').send(registration).expect(201);
    await request(app).post('/api/auth/register').send({ ...registration, email: 'other@example.com' }).expect(409);
    await request(app).post('/api/auth/register').send({ ...registration, id: '2002' }).expect(409);
    await request(app).post('/api/auth/register').send({ ...registration, id: '123', email: 'admin@example.com' }).expect(403);
  });

  test('logs in and retrieves the current user', async () => {
    await request(app).post('/api/auth/register').send(registration).expect(201);
    const login = await request(app)
      .post('/api/auth/login')
      .send({ id: registration.id, password: registration.password })
      .expect(200);
    const current = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${login.body.token}`)
      .expect(200);
    expect(current.body.user.id).toBe(registration.id);
    expect(JSON.stringify(current.body)).not.toContain('passwordHash');
  });

  test('rejects invalid credentials and missing or invalid tokens', async () => {
    await request(app).post('/api/auth/register').send(registration).expect(201);
    await request(app).post('/api/auth/login').send({ id: registration.id, password: 'wrong-password' }).expect(401);
    await request(app).get('/api/auth/me').expect(401);
    await request(app).get('/api/auth/me').set('Authorization', 'Bearer invalid').expect(401);
  });
});
