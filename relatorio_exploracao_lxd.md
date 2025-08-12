# Parte 2.B: Exploração com LXD

Nesta seção, utilizamos o LXD, um gerenciador de containers moderno para LXC, que oferece uma experiência de usuário simplificada através de uma API REST e uma ferramenta de linha de comando (`lxc`) mais poderosa.

## 1. Instalação e Configuração

Instalamos o LXD via `snap` e adicionamos nosso usuário ao grupo `lxd` para evitar o uso constante de `sudo`.

```bash
sudo snap install lxd
sudo usermod -aG lxd $USER
newgrp lxd
```

Em seguida, inicializamos o ambiente LXD com `lxd init`, aceitando todas as opções padrão para uma configuração local simples.

```bash
lxd init
```

## 2. Criação e Gerenciamento do Container

O gerenciamento de containers com o comando `lxc` é muito mais direto.

### 2.1. Lançar Container Debian 12

O comando a seguir baixa a imagem `debian/12` do repositório `images:` e inicia o container chamado `meu-lxd-debian` em um único passo.

```bash
lxc launch images:debian/12 meu-lxd-debian
```

### 2.2. Operações Básicas

Comandos para gerenciar o ciclo de vida do container:

```bash
# Listar containers em execução
lxc list

# Acessar o shell do container
lxc exec meu-lxd-debian -- bash

# Parar o container
lxc stop meu-lxd-debian

# Iniciar o container novamente
lxc start meu-lxd-debian

# Deletar o container permanentemente
lxc delete meu-lxd-debian
```

A experiência com LXD foi notavelmente mais rápida e intuitiva em comparação com as ferramentas `lxc-*` tradicionais.
