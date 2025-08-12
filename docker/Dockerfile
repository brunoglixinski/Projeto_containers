# Usar a imagem oficial do Node.js como base
FROM node:18-alpine

# Definir o diretório de trabalho dentro do container
WORKDIR /app

# Copiar o arquivo da aplicação para dentro do diretório de trabalho
COPY index.js .

# Expor a porta 3000 para fora do container
EXPOSE 3000

# O comando que será executado quando o container iniciar
CMD ["node", "index.js"]
