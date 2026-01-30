require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');
const errorhandler = require('./src/middleware/errorhandler');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const authRoutes = require('./src/routes/auth');
const cascosRoutes = require('./src/routes/cascos');

app.use('/api/auth', authRoutes);
app.use('/api/cascos', cascosRoutes);

app.get('/', (req, res) => {
  res.send('¡Servidor de Halo Cascos funcionando! 🎮');
});

app.use(errorhandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});