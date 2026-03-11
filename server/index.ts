import { Hono } from 'hono';

const app = new Hono();

app.get('/api/', (c) => c.json({ msg: 'gottem' }));

export default app;
