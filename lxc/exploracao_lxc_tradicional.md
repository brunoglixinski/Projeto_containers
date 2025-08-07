# Exploração de LXC Tradicional

Nesta seção, documentei o processo de configuração e criação de containers de sistema utilizando as ferramentas tradicionais do LXC (`lxc-*`) e o gerenciador gráfico `virt-manager`.

## 1. Preparação do Ambiente e Instalação

O primeiro passo foi instalar todos os pacotes necessários para o LXC e as ferramentas de virtualização.

```bash
sudo apt update
sudo apt install lxc virt-manager libvirt-daemon-system lxc-templates libvirt-clients -y
```

Durante o processo, encontrei algumas falhas que precisaram ser corrigidas.

### 1.1. Correção de Dependências

A primeira tentativa de instalação falhou devido a listas de pacotes desatualizadas. Corrigi isso com os seguintes comandos antes de tentar a instalação novamente:

```bash
sudo apt update
sudo apt --fix-broken install
```

## 2. Configuração do Sistema

Com os pacotes instalados, foi necessário configurar o sistema para suportar os containers.

### 2.1. Configuração do Diretório LXC

O diretório de configuração `/etc/lxc` não foi criado automaticamente. Tive que criá-lo manualmente:

```bash
sudo mkdir -p /etc/lxc
```

### 2.2. Configuração da Rede (Bridge)

Para que os containers tivessem acesso à rede, configurei uma bridge padrão editando o arquivo `/etc/lxc/default.conf`:

```bash
sudo nano /etc/lxc/default.conf
```

O conteúdo adicionado foi:
```conf
lxc.net.0.type = veth
lxc.net.0.link = lxcbr0
lxc.net.0.flags = up
lxc.net.0.hwaddr = 00:16:3e:xx:xx:xx
```

### 2.3. Inicialização do Serviço `libvirt`

O serviço `libvirt`, que gerencia a rede e os containers, não estava rodando. Eu o iniciei e habilitei para iniciar com o sistema:

```bash
# O serviço correto no sistema era o 'libvirtd.service'
sudo systemctl start libvirtd.service
sudo systemctl enable libvirtd.service
```

Com o serviço rodando, ativei a rede padrão:
```bash
sudo virsh net-start default
sudo virsh net-autostart default
```

## 3. Criação e Exploração dos Containers

Com o ambiente pronto, parti para a criação dos containers.

### 3.1. Container `busybox` (Minimalista)

Criamos um container extremamente leve usando o template `busybox`.

```bash
# Criar o container
sudo lxc-create -n meu-busybox -t busybox

# Iniciar o container
sudo lxc-start -n meu-busybox

# Listar containers em execução
sudo lxc-ls --fancy

# Acessar o shell do container
sudo lxc-attach -n meu-busybox

# Parar o container
sudo lxc-stop -n meu-busybox
```

### 3.2. Container `debian` (Sistema Completo)

A tentativa de criar um container Debian com o template padrão falhou, pois o script do template estava desatualizado.

**Comando que falhou:**
```bash
# Este comando resultou em erro de download
sudo lxc-create -n meu-debian -t debian -- --release bookworm
```

**Solução:**
Utilizamos o template `download`, que é mais moderno e confiável. Primeiro, destruímos o container falho:

```bash
sudo lxc-destroy -n meu-debian
```

Em seguida, recriamos usando o template `download` de forma interativa, escolhendo `debian`, `bookworm` e `amd64`:

```bash
sudo lxc-create -n meu-debian -t download
```

Após a criação bem-sucedida, exploramos o container:
```bash
# Iniciar
sudo lxc-start -n meu-debian

# Acessar
sudo lxc-attach -n meu-debian

# Parar
sudo lxc-stop -n meu-debian
```

## 4. Exploração com `virt-manager`

Finalmente, abrimos a ferramenta gráfica `virt-manager`. Nela, foi possível visualizar os dois containers (`meu-busybox` e `meu-debian`), verificar seus status (RUNNING/STOPPED) e gerenciá-los através da interface, confirmando a integração entre as ferramentas.
