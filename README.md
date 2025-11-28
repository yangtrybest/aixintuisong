# 💕 爱心推送器 (Heart Pusher)

一个可以推送动态粒子爱心效果到网页的项目，支持外网访问。

## 项目结构

```
heart-pusher/
├── electron-app/     # Electron管理端（推送控制台）
│   ├── main.js       # Electron主进程
│   ├── preload.js    # 预加载脚本
│   ├── index.html    # 管理界面
│   ├── renderer.js   # 渲染进程脚本
│   └── package.json
├── server/           # Node.js后端服务
│   ├── index.js      # Express + Socket.IO 服务器
│   └── package.json
├── public/           # 展示页面（Canvas爱心动画）
│   ├── index.html    # 展示页面
│   └── heart.js      # 爱心粒子动画
└── README.md
```

## 快速开始

### 1. 启动服务器

```bash
cd server
npm install
npm start
```

服务器默认运行在 `http://localhost:3000`

### 2. 启动Electron管理端

```bash
cd electron-app
npm install
npm start
```

### 3. 访问展示页面

打开浏览器访问 `http://localhost:3000` 即可看到爱心展示页面。

## 功能说明

### 管理端功能
- **服务器地址**: 配置后端服务器地址
- **附带消息**: 在爱心动画下方显示文字
- **爱心颜色**: 自定义粒子颜色
- **粒子数量**: 调整粒子密度（100-2000）
- **推送爱心**: 向所有连接的客户端推送爱心动画
- **停止**: 停止当前动画

### 展示页面功能
- 实时接收WebSocket推送
- 动态粒子爱心动画
- 自适应屏幕大小
- 显示推送消息

## 外网访问

### 方法1: 部署到云服务器

1. 将 `server/` 和 `public/` 目录上传到云服务器
2. 安装Node.js环境
3. 运行 `npm install && npm start`
4. 配置防火墙开放3000端口
5. 使用服务器公网IP访问

### 方法2: 使用内网穿透

使用 ngrok、frp、花生壳等内网穿透工具：

```bash
# 使用ngrok示例
ngrok http 3000
```

## 技术栈

- **管理端**: Electron + HTML/CSS/JS
- **后端**: Node.js + Express + Socket.IO
- **展示页**: HTML5 Canvas + Socket.IO Client
- **动画算法**: 心形参数方程 (16sin³t, 13cost-5cos2t-2cos3t-cos4t)

## 打包发布

### 打包Electron应用

```bash
cd electron-app
npm run build
```

## API接口

### GET /api/status
获取当前状态

### POST /api/push
推送爱心动画
```json
{
  "message": "I Love You",
  "color": "#ff6b8a",
  "particleCount": 500
}
```

### POST /api/stop
停止动画

## License

MIT
