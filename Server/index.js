const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../app'))); // віддає frontend

mongoose.connect('mongodb://localhost:27017/ChatUser', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
},{ versionKey: false });

const User = mongoose.model('User', userSchema, 'users');

// Реєстрація
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).send('Користувач вже існує');

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashed });
    await user.save();

    res.status(200).send('OK');
  } catch (e) {
    res.status(500).send('Помилка сервера');
  }
});

// Вхід
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).send('Невірний логін');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).send('Невірний пароль');

    res.status(200).send('OK');
  } catch (e) {
    res.status(500).send('Помилка сервера');
  }
});

// Запуск сервера
app.listen(3000, () => console.log('Сервер запущено на http://localhost:3000'));

//const ws = require('ws');
//const server = new ws.Server({port: '3000'});

//server.on('connection', socket => {
//    socket.on('message', message => {
//        socket.send(`${message}`)
//    })
//})