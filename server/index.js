// db.json 을 가상 DB로 쓰는 REST API: /api/:collection[/:id]
import express from 'express';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import authRouter from './auth.js';

const DB = new URL('./db.json', import.meta.url);
if (!existsSync(DB)) await import('./seed.js');

const load = () => JSON.parse(readFileSync(DB, 'utf8'));
const save = (db) => writeFileSync(DB, JSON.stringify(db, null, 2));

const app = express();
app.use(express.json());
app.use('/api/auth', authRouter({ load, save }));

// 없는 컬렉션은 404. users는 비밀번호가 들어 있어 여기서 막고 /api/auth 로만 다룸
app.use('/api/:col', (req, res, next) => {
  req.db = load();
  if (req.params.col === 'users' || !Array.isArray(req.db[req.params.col])) return res.status(404).json({ error: '없는 컬렉션' });
  next();
});

app.get('/api/:col', (req, res) => res.json(req.db[req.params.col]));

app.get('/api/:col/:id', (req, res) => {
  const item = req.db[req.params.col].find((x) => x.id === Number(req.params.id));
  item ? res.json(item) : res.status(404).json({ error: '없음' });
});

app.post('/api/:col', (req, res) => {
  const list = req.db[req.params.col];
  const item = { ...req.body, id: Math.max(0, ...list.map((x) => x.id)) + 1 };
  list.push(item);
  save(req.db);
  res.status(201).json(item);
});

app.put('/api/:col/:id', (req, res) => {
  const list = req.db[req.params.col];
  const i = list.findIndex((x) => x.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: '없음' });
  list[i] = { ...list[i], ...req.body, id: list[i].id };
  save(req.db);
  res.json(list[i]);
});

app.delete('/api/:col/:id', (req, res) => {
  const list = req.db[req.params.col];
  const i = list.findIndex((x) => x.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: '없음' });
  list.splice(i, 1);
  save(req.db);
  res.status(204).end();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API 서버: http://localhost:${PORT}/api`));
