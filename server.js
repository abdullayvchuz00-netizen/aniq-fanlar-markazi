require('dotenv').config();
const express = require('express');
const cors = require('cors');

const smsRoutes = require('./routes/sms');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Server ishlayotganini tekshirish uchun
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Aniq Fanlar Markazi SMS backend serveri ishlamoqda' });
});

app.use('/api/sms', smsRoutes);

app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi: http://localhost:${PORT}`);
});
