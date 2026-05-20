const express = require('express');
const jwt = require('jsonwebtoken');
const { teachers, students } = require('../data');
const { JWT_SECRET } = require('../config');

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'E-mail e senha são obrigatórios' });
  }

  const teacher = teachers.find(
    (t) => t.email === email && t.password === password
  );
  if (teacher) {
    const payload = { id: teacher.id, role: 'teacher' };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...safeTeacher } = teacher;
    return res.json({
      token,
      user: { ...safeTeacher, role: 'teacher', token },
    });
  }

  const student = students.find(
    (s) => s.email === email && s.password === password
  );
  if (student) {
    const payload = { id: student.id, role: 'student' };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...safeStudent } = student;
    return res.json({
      token,
      user: { ...safeStudent, role: 'student', token },
    });
  }

  res.status(401).json({ message: 'Credenciais inválidas' });
});

module.exports = router;
