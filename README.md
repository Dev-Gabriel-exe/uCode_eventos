# 🚀 uCode - Portfólio de Sites para Eventos

Portfólio profissional para venda de sites personalizados para eventos (casamentos, formaturas, aniversários e corporativos).

## 🎨 Tecnologias

- **React** 18.2.0
- **Tailwind CSS** 3.3.6
- **Vite** 5.0.8
- **Lucide React** (ícones)

## 📦 Instalação

### 1. Clone ou baixe o projeto

```bash
cd ucode-portfolio
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Execute localmente

```bash
npm run dev
```

O site estará disponível em `http://localhost:3000`

## 🌐 Deploy no Vercel

### Primeira vez

1. **Instale o Vercel CLI (se não tiver):**
```bash
npm install -g vercel
```

2. **Faça login:**
```bash
vercel login
```

3. **Deploy:**
```bash
npm run build
vercel
```

Siga as instruções e escolha:
- Set up and deploy? → **Yes**
- Which scope? → Sua conta
- Link to existing project? → **No**
- Project name? → `ucode-portfolio`
- In which directory is your code? → `./`
- Override settings? → **No**

4. **Deploy em produção:**
```bash
vercel --prod
```

### Deploys futuros

Sempre que fizer alterações:
```bash
npm run build
vercel --prod
```

## 🎨 Personalização

### Mudar Cores

Edite o arquivo `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#00D9FF',  // Azul Elétrico - MUDE AQUI
  },
  accent: {
    500: '#00FFF0',  // Ciano - MUDE AQUI
  }
}
```

### Adicionar Projetos

Edite `src/components/Portfolio.jsx`:

```javascript
const projects = [
  {
    id: 1,
    category: 'casamento', // ou 'formatura', 'aniversario', 'corporativo'
    title: 'Nome do Projeto',
    description: 'Descrição breve',
    image: 'URL_DA_IMAGEM',
    link: 'https://link-do-site.com',
    video: 'https://link-do-video.mp4', // opcional
    features: ['Feature 1', 'Feature 2']
  }
]
```

### Adicionar Depoimentos

Edite `src/components/Testimonials.jsx`:

```javascript
const testimonials = [
  {
    name: 'Nome do Cliente',
    event: 'Tipo de Evento',
    avatar: 'URL_DO_AVATAR',
    rating: 5,
    text: 'Depoimento aqui...'
  }
]
```

### Mudar Número do WhatsApp

Busque por `5586995339346` em todos os arquivos e substitua pelo seu número.

## 📁 Estrutura de Pastas

```
ucode-portfolio/
├── public/
│   ├── images/          # Adicione suas imagens aqui
│   └── videos/          # Adicione vídeos demos aqui
├── src/
│   ├── components/      # Componentes React
│   ├── styles/          # Estilos CSS
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── tailwind.config.js   # ← Edite cores aqui
└── README.md
```

## 📸 Adicionando Imagens

1. Coloque imagens em `public/images/`
2. Use no código: `/images/nome-da-imagem.jpg`

**Imagens recomendadas:**
- Logo: SVG ou PNG transparente
- Portfólio: 800x600px mínimo
- Hero: 1920x1080px

## 🎥 Adicionando Vídeos

1. Coloque vídeos em `public/videos/`
2. Use no código:

```javascript
<video autoPlay loop muted>
  <source src="/videos/demo.mp4" type="video/mp4" />
</video>
```

## 🐛 Problemas Comuns

### Erro ao instalar dependências
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro no build
```bash
npm run build --verbose
```

### Site não atualiza no Vercel
- Limpe o cache do navegador
- Aguarde alguns minutos
- Verifique os logs no dashboard do Vercel

## 📞 Contato

- **WhatsApp**: (86) 99533-9346
- **Email**: contato@ucode.com.br

## 📄 Licença

Este projeto é de propriedade da uCode. Todos os direitos reservados.

---

**Desenvolvido com 💙 pela uCode**