# Parte 4: Exploração do Podman

Nesta seção, exploramos o Podman como uma alternativa moderna e segura ao Docker.

## 1. Vantagens e Configuração

A principal vantagem do Podman é sua arquitetura "daemonless" e "rootless by default". Ele não requer um serviço (daemon) em execução com privilégios de root, o que aumenta a segurança do sistema. A instalação foi direta:

```bash
sudo apt install podman -y
```
Nenhuma configuração adicional de permissões foi necessária.

## 2. Exploração de Container Rootless

Todos os comandos foram executados como um usuário padrão, demonstrando a natureza rootless da ferramenta.

```bash
# Baixar e rodar um container de teste
podman run --rm hello-world

# Listar containers
podman ps -a
```

## 3. Compatibilidade com Dockerfile

Para testar a compatibilidade, reutilizamos o mesmo `Dockerfile` e a aplicação `index.js` da seção do Docker para construir uma imagem com o Podman.

O processo foi idêntico:
```bash
# Navegar para o diretório com o Dockerfile
cd docker/

# Construir a imagem
podman build -t meu-app-podman .

# Executar o container
podman run -d -p 8081:3000 --name meu-servidor-podman meu-app-podman

# Testar
curl localhost:8081

# Limpeza
podman stop meu-servidor-podman
podman rm meu-servidor-podman
```
O Podman demonstrou ser uma alternativa totalmente compatível e mais segura para os mesmos fluxos de trabalho, cumprindo o requisito de explorar containers em modo rootless de forma nativa.
