const request = require('supertest');

const app = require('../src/app');
const Transfer = require('../src/models/Transfer');
const User = require('../src/models/User');
const { createUser } = require('./helpers');

describe('transfers', () => {
  test('atomically transfers funds and exposes sent/received history', async () => {
    const sender = await createUser({ id: '3001' });
    const recipient = await createUser({ id: '3002' });
    await request(app)
      .post('/api/transfers')
      .set('Authorization', `Bearer ${sender.token}`)
      .send({ recipientId: recipient.user.id, amount: 125.5 })
      .expect(201);

    const [freshSender, freshRecipient] = await Promise.all([
      User.findById(sender.user._id),
      User.findById(recipient.user._id)
    ]);
    expect(freshSender.balance).toBe(874.5);
    expect(freshRecipient.balance).toBe(1125.5);

    const sent = await request(app).get('/api/transfers').set('Authorization', `Bearer ${sender.token}`).expect(200);
    const received = await request(app).get('/api/transfers').set('Authorization', `Bearer ${recipient.token}`).expect(200);
    expect(sent.body.transfers[0]).toMatchObject({ direction: 'sent', amount: 125.5 });
    expect(received.body.transfers[0]).toMatchObject({ direction: 'received', amount: 125.5 });
  });

  test.each([
    [{ recipientId: '3002', amount: 0 }, 400],
    [{ recipientId: '3002', amount: -1 }, 400],
    [{ recipientId: '3002', amount: 1.001 }, 400],
    [{ recipientId: 'missing', amount: 1 }, 404]
  ])('rejects invalid transfer %#', async (body, status) => {
    const sender = await createUser({ id: '3001' });
    await createUser({ id: '3002' });
    await request(app).post('/api/transfers').set('Authorization', `Bearer ${sender.token}`).send(body).expect(status);
  });

  test('rejects self-transfer and insufficient funds without partial writes', async () => {
    const sender = await createUser({ id: '3001', balance: 10 });
    const recipient = await createUser({ id: '3002' });
    await request(app).post('/api/transfers').set('Authorization', `Bearer ${sender.token}`).send({ recipientId: '3001', amount: 1 }).expect(400);
    await request(app).post('/api/transfers').set('Authorization', `Bearer ${sender.token}`).send({ recipientId: '3002', amount: 11 }).expect(400);
    expect((await User.findById(sender.user._id)).balance).toBe(10);
    expect((await User.findById(recipient.user._id)).balance).toBe(1000);
    expect(await Transfer.countDocuments()).toBe(0);
  });

  test('concurrent requests cannot overspend', async () => {
    const sender = await createUser({ id: '3001', balance: 100 });
    await createUser({ id: '3002' });
    await createUser({ id: '3003' });
    const responses = await Promise.all([
      request(app).post('/api/transfers').set('Authorization', `Bearer ${sender.token}`).send({ recipientId: '3002', amount: 80 }),
      request(app).post('/api/transfers').set('Authorization', `Bearer ${sender.token}`).send({ recipientId: '3003', amount: 80 })
    ]);
    expect(responses.map(({ status }) => status).sort()).toEqual([201, 400]);
    expect((await User.findById(sender.user._id)).balance).toBe(20);
    expect(await Transfer.countDocuments()).toBe(1);
  });
});
