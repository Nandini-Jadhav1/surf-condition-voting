const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(cors());
app.use(express.json());

// attach io to every request so routes can use it
app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use('/api/beaches', require('./routes/beaches'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/auth',    require('./routes/auth'));

io.on('connection', socket => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    server.listen(5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => console.log(err));
