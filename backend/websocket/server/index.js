const WebSocket = require('ws');

// 建立 WebSocket Server（跑在 8080）
const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server running on ws://localhost:8080');

wss.on('connection', (ws) => {
  console.log('🟢 client connected');

  // 收到 client 訊息
  ws.on('message', (message) => {
    console.log('📩 from client:', message.toString());

    // 回傳給 client
    ws.send(`Server received: ${message}`);
  });

  // client 關閉
  ws.on('close', () => {
    console.log('🔴 client disconnected');
  });
});