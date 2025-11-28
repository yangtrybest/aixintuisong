// 爱心粒子动画 - 基于心形参数方程
class HeartAnimation {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.isPlaying = false;
    this.baseColor = { r: 255, g: 107, b: 138 };
    this.message = '';
    
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }
  
  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
    this.scale = Math.min(this.width, this.height) / 40;
  }
  
  // 心形参数方程
  heart(t, scale = 1) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return {
      x: this.centerX + x * this.scale * scale,
      y: this.centerY - y * this.scale * scale
    };
  }
  
  // 初始化粒子
  initParticles(count = 500) {
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 2 + 0.5,
        angle: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2
      });
    }
  }
  
  // 解析颜色
  parseColor(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      this.baseColor = {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      };
    }
  }
  
  // 开始动画
  start(config = {}) {
    this.isPlaying = true;
    this.message = config.message || '';
    
    if (config.color) {
      this.parseColor(config.color);
    }
    
    this.initParticles(config.particleCount || 500);
    
    // 显示消息
    const msgEl = document.getElementById('message');
    if (this.message) {
      msgEl.textContent = this.message;
      msgEl.classList.add('show');
    }
    
    // 隐藏等待提示
    document.getElementById('waiting').classList.add('hidden');
    
    this.animate();
  }
  
  // 停止动画
  stop() {
    this.isPlaying = false;
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    const msgEl = document.getElementById('message');
    msgEl.classList.remove('show');
    
    document.getElementById('waiting').classList.remove('hidden');
  }
  
  // 动画循环
  animate() {
    if (!this.isPlaying) return;
    
    // 半透明清除，产生拖尾效果
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    this.ctx.fillRect(0, 0, this.width, this.height);
    
    // 更新和绘制粒子
    for (const p of this.particles) {
      // 更新角度
      p.angle += p.speed;
      if (p.angle > Math.PI * 2) p.angle -= Math.PI * 2;
      
      // 计算目标位置（心形上的点）
      const target = this.heart(p.angle, 1.2);
      
      // 平滑移动向目标
      p.x += (target.x - p.x) * 0.05;
      p.y += (target.y - p.y) * 0.05;
      
      // 动态颜色
      const colorOffset = Math.sin(p.angle + p.phase);
      const r = Math.min(255, this.baseColor.r + colorOffset * 30);
      const g = Math.min(255, this.baseColor.g + colorOffset * 50);
      const b = Math.min(255, this.baseColor.b + colorOffset * 50);
      
      // 绘制粒子
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      this.ctx.fill();
      
      // 添加发光效果
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.5)`;
    }
    
    requestAnimationFrame(() => this.animate());
  }
}

// 初始化
const canvas = document.getElementById('canvas');
const heartAnim = new HeartAnimation(canvas);

// WebSocket连接
const socket = io();

socket.on('connect', () => {
  console.log('🔗 已连接到服务器');
});

socket.on('init', (state) => {
  console.log('📦 收到初始状态:', state);
  if (state.isPlaying) {
    heartAnim.start(state);
  }
});

socket.on('heart-push', (state) => {
  console.log('💕 收到爱心推送:', state);
  heartAnim.start(state);
});

socket.on('heart-stop', () => {
  console.log('⏹️ 停止播放');
  heartAnim.stop();
});

socket.on('disconnect', () => {
  console.log('❌ 与服务器断开连接');
});
