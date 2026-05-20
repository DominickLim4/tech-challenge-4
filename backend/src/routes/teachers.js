const express = require('express');
const { randomUUID } = require('crypto');
const { teachers } = require('../data');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function paginate(array, page, limit) {
  const p = Math.max(1, parseInt(page) || 1);
  const l = Math.max(1, parseInt(limit) || 10);
  const start = (p - 1) * l;
  return {
    data: array.slice(start, start + l),
    total: array.length,
    page: p,
    limit: l,
    totalPages: Math.ceil(array.length / l),
  };
}

function safe(teacher) {
  const { password, ...rest } = teacher;
  return rest;
}

router.get('/', requireAuth, (req, res) => {
  const { page, limit } = req.query;
  const result = paginate(teachers, page, limit);
  res.json({ ...result, data: result.data.map(safe) });
});

router.get('/:id', requireAuth, (req, res) => {
  const teacher = teachers.find((t) => t.id === req.params.id);
  if (!teacher) return res.status(404).json({ message: 'Professor não encontrado' });
  res.json(safe(teacher));
});

router.post('/', requireAuth, (req, res) => {
  const { name, email, subject, password } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Campos obrigatórios: name, email' });
  }
  if (teachers.find((t) => t.email === email)) {
    return res.status(409).json({ message: 'E-mail já cadastrado' });
  }
  const teacher = {
    id: randomUUID(),
    name,
    email,
    subject: subject || null,
    password: password || '123456',
  };
  teachers.push(teacher);
  res.status(201).json(safe(teacher));
});

router.put('/:id', requireAuth, (req, res) => {
  const idx = teachers.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Professor não encontrado' });
  const { name, email, subject, password } = req.body;
  teachers[idx] = {
    ...teachers[idx],
    ...(name && { name }),
    ...(email && { email }),
    ...(subject !== undefined && { subject }),
    ...(password && { password }),
  };
  res.json(safe(teachers[idx]));
});

router.delete('/:id', requireAuth, (req, res) => {
  const idx = teachers.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Professor não encontrado' });
  teachers.splice(idx, 1);
  res.status(204).end();
});

module.exports = router;
