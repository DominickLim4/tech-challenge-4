const express = require('express');
const { randomUUID } = require('crypto');
const { students } = require('../data');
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

function safe(student) {
  const { password, ...rest } = student;
  return rest;
}

router.get('/', requireAuth, (req, res) => {
  const { page, limit } = req.query;
  const result = paginate(students, page, limit);
  res.json({ ...result, data: result.data.map(safe) });
});

router.get('/:id', requireAuth, (req, res) => {
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: 'Aluno não encontrado' });
  res.json(safe(student));
});

router.post('/', requireAuth, (req, res) => {
  const { name, email, grade, password } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Campos obrigatórios: name, email' });
  }
  if (students.find((s) => s.email === email)) {
    return res.status(409).json({ message: 'E-mail já cadastrado' });
  }
  const student = {
    id: randomUUID(),
    name,
    email,
    grade: grade || null,
    password: password || '123456',
  };
  students.push(student);
  res.status(201).json(safe(student));
});

router.put('/:id', requireAuth, (req, res) => {
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Aluno não encontrado' });
  const { name, email, grade, password } = req.body;
  students[idx] = {
    ...students[idx],
    ...(name && { name }),
    ...(email && { email }),
    ...(grade !== undefined && { grade }),
    ...(password && { password }),
  };
  res.json(safe(students[idx]));
});

router.delete('/:id', requireAuth, (req, res) => {
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Aluno não encontrado' });
  students.splice(idx, 1);
  res.status(204).end();
});

module.exports = router;
