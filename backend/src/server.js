const express = require('express');
const cors = require('cors');
const { PORT } = require('./config');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/posts', require('./routes/posts'));
app.use('/teachers', require('./routes/teachers'));
app.use('/students', require('./routes/students'));

app.get('/health', (_, res) => res.json({ status: 'ok' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\nBlogApp API rodando em http://0.0.0.0:${PORT}`);
  console.log('\nCredenciais de acesso:');
  console.log('  Professor: professor@blogapp.com / 123456');
  console.log('  Aluno:     lucas@aluno.com / 123456\n');
});
