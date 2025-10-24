const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Serve static React-like app from public/
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('client connected', socket.id);
  socket.on('chat message', (msg) => {
    // Broadcast to all clients except the sender (avoid duplicating the message
    // in the sender's UI when the client already appended it locally)
    socket.broadcast.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('client disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
