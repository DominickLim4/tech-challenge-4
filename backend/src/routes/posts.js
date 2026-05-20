const express = require('express');
const { randomUUID } = require('crypto');
const { posts } = require('../data');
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

router.get('/', (req, res) => {
  const { search, page, limit } = req.query;
  let filtered = [...posts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
    );
  }
  res.json(paginate(filtered, page, limit));
});

router.get('/:id', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: 'Post não encontrado' });
  res.json(post);
});

router.post('/', requireAuth, (req, res) => {
  const { title, content, author, subject } = req.body;
  if (!title || !content || !author || !subject) {
    return res.status(400).json({ message: 'Campos obrigatórios: title, content, author, subject' });
  }
  const post = {
    id: randomUUID(),
    title,
    content,
    author,
    subject,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  posts.unshift(post);
  res.status(201).json(post);
});

router.put('/:id', requireAuth, (req, res) => {
  const idx = posts.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Post não encontrado' });
  const { title, content, author, subject } = req.body;
  posts[idx] = {
    ...posts[idx],
    ...(title && { title }),
    ...(content && { content }),
    ...(author && { author }),
    ...(subject && { subject }),
    updatedAt: new Date().toISOString(),
  };
  res.json(posts[idx]);
});

router.delete('/:id', requireAuth, (req, res) => {
  const idx = posts.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Post não encontrado' });
  posts.splice(idx, 1);
  res.status(204).end();
});

module.exports = router;
