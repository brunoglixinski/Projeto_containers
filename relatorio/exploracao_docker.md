# Parte 3: Exploração do Docker

Nesta seção, exploramos o Docker, a plataforma de containerização de aplicações mais popular. O foco foi criar uma imagem customizada com `Dockerfile` e explorar o modo de execução `rootless`.

## 3.A: Docker Padrão

### 1. Preparação do Ambiente
Asseguramos que o usuário tinha permissão para executar comandos Docker sem `sudo`.
```bash
sudo usermod -aG docker $USER
newgrp docker
```

### 2. Criação de Imagem com `Dockerfile`
Criamos uma aplicação web simples em Node.js (`index.js`) e um `Dockerfile` para empacotá-la.

**`index.js`:**
```javascript
const http = require('http');
const os = require('os');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Olá do container Docker rodando no host: ${os.hostname()}\n`);
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Servidor rodando na porta 3000');
});
```

**`Dockerfile`:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY index.js .
EXPOSE 3000
CMD ["node", "index.js"]
```

### 3. Build e Execução
Com os arquivos prontos, construímos a imagem e executamos o container.

```bash
# Construir a imagem
docker build -t meu-app-node .

# Rodar o container
docker run -d -p 8080:3000 --name meu-servidor-web meu-app-node

# Testar com curl
curl localhost:8080

# Parar e remover
docker stop meu-servidor-web
docker rm meu-servidor-web
```

## 3.B: Docker Rootless

Para maior segurança, configuramos e testamos o modo rootless.

### 1. Instalação
```bash
sudo apt install -y uidmap
dockerd-rootless-setuptool.sh install
```

### 2. Configuração do Ambiente
Após a instalação, o script proveu variáveis de ambiente que foram exportadas no terminal para que o cliente Docker se comunicasse com o daemon rootless. Exemplo:
```bash
export DOCKER_HOST=unix:///run/user/1000/docker.sock
```

### 3. Teste
Com a variável `DOCKER_HOST` ativa, um simples `docker run` confirmou a operação em modo rootless:
```bash
docker run --rm hello-world
```
O daemon, containers e imagens agora rodam sob o namespace do usuário, sem privilégios de root no host.
