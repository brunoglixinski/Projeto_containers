const http = require('http');
const os = require('os');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Olá do container Docker rodando no host: ${os.hostname()}\n`);
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Servidor rodando na porta 3000');
});
