const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// 存储当前状态
let heartState = {
  isPlaying: false,
  message: '',
  color: '#ff6b8a',
  particleCount: 500
};

// API路由 - 获取当前状态
app.get('/api/status', (req, res) => {
  res.json(heartState);
});

// API路由 - 推送爱心
app.post('/api/push', (req, res) => {
  const { message, color, particleCount } = req.body;
  
  heartState = {
    isPlaying: true,
    message: message || '',
    color: color || '#ff6b8a',
    particleCount: particleCount || 500
  };
  
  // 向所有客户端广播
  io.emit('heart-push', heartState);
  
  console.log('Love heart pushed:', heartState);
  res.json({ success: true, state: heartState });
});

// API路由 - 停止播放
app.post('/api/stop', (req, res) => {
  heartState.isPlaying = false;
  io.emit('heart-stop');
  res.json({ success: true });
});

// WebSocket连接
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // 发送当前状态给新连接的客户端
  socket.emit('init', heartState);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// 启动服务器
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
