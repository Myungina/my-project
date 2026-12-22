// 회원가입 / 로그인 / 로그아웃 / 내 정보: /api/auth/*
import { Router } from 'express';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

// 비밀번호는 원문 대신 "salt:hash" 로 저장
export function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}

function checkPassword(password, stored) {
  const hashed = hashPassword(password, stored.split(':')[0]);
  return hashed.length === stored.length && timingSafeEqual(Buffer.from(hashed), Buffer.from(stored));
}

const WEEK = 7 * 24 * 60 * 60 * 1000;
const cookieOptions = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' };

//서버를 재시작하면 로그아웃
const sessions = new Map(); // token → { userId, expires }

const getToken = (req) => /(?:^|;\s*)sid=([^;]+)/.exec(req.headers.cookie ?? '')?.[1];

// 로그인한 유저의 id, 아니면 null
export function getUserId(req) {
  const session = sessions.get(getToken(req));
  return session && session.expires > Date.now() ? session.userId : null;
}

function logIn(res, userId) {
  const token = randomBytes(32).toString('hex');
  sessions.set(token, { userId, expires: Date.now() + WEEK });
  res.cookie('sid', token, { ...cookieOptions, maxAge: WEEK });
}

const toPublic = ({ id, name, email }) => ({ id, name, email });
const text = (value) => (typeof value === 'string' ? value : '');

export default function authRouter({ load, save }) {
  const router = Router();

  //회원가입
  router.post('/signup', (req, res) => {
    const name = text(req.body?.name).trim();
    const email = text(req.body?.email).trim().toLowerCase();
    const password = text(req.body?.password);

    if (!name || name.length > 30) return res.status(400).json({ error: '이름을 30자 이내로 입력해 주세요.' });
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ error: '이메일 형식을 확인해 주세요.' });
    if (password.length < 8 || password.length > 100)
      return res.status(400).json({ error: '비밀번호는 8자 이상 100자 이하로 입력해 주세요.' });

    const db = load();
    if (db.users.some((u) => u.email === email))
      return res.status(409).json({ error: '이미 가입된 이메일입니다.' });

    const id = Math.max(0, ...db.users.map((u) => u.id)) + 1;
    const user = { id, name, email, password: hashPassword(password) };
    db.users.push(user);
    save(db);
    logIn(res, id);
    res.status(201).json(toPublic(user));
  });


  //로그인
  router.post('/login', (req, res) => {
    const email = text(req.body?.email).trim().toLowerCase();
    const password = text(req.body?.password);
    const user = load().users.find((u) => u.email === email);

    if (!user?.password || password.length > 100 || !checkPassword(password, user.password))
      return res.status(401).json({ error: '이메일 또는 비밀번호가 맞지 않습니다.' });

    logIn(res, user.id);
    res.json(toPublic(user));
  });

  //로그아웃
  router.post('/logout', (req, res) => {
    sessions.delete(getToken(req));
    res.clearCookie('sid', cookieOptions);
    res.status(204).end();
  });

  // 로그인 전이면 null
  router.get('/me', (req, res) => {
    const user = load().users.find((u) => u.id === getUserId(req));
    res.json(user ? toPublic(user) : null);
  });

  return router;
}
