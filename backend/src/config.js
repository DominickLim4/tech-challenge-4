const JWT_SECRET = process.env.JWT_SECRET || 'blogapp-secret-dev';
const PORT = process.env.PORT || 3000;

module.exports = { JWT_SECRET, PORT };
