const request = require('supertest');

const app = require('../src/app');
const { createUser } = require('./helpers');

describe('administrator authorization', () => {
  test('allows ID 123 to list users without sensitive fields', async () => {
    const admin = await createUser({ id: '123', email: 'admin@example.com' });
    await createUser({ id: '4001' });
    const response = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${admin.token}`)
      .expect(200);
    expect(response.body.users).toHaveLength(2);
    expect(response.body.users[0]).toEqual(expect.objectContaining({ firstName: expect.any(String), balance: expect.any(Number) }));
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
  });

  test('denies regular users and unauthenticated requests', async () => {
    const regular = await createUser({ id: '4001' });
    await request(app).get('/api/admin/users').set('Authorization', `Bearer ${regular.token}`).expect(403);
    await request(app).get('/api/admin/users').expect(401);
  });
});
