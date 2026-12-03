# Silva Segurança Maricá — Site Institucional

Site institucional responsivo da **Silva Segurança Maricá**, focado em instalação, configuração de acesso pelo celular, manutenção e suporte técnico de câmeras de segurança em Maricá e região.

## Estrutura do Projeto (GitHub & Vercel)

```text
├── public/
│   ├── favicon.svg              # Ícone da marca
│   ├── robots.txt               # Indexação de buscadores
│   └── images/                  # Imagens locais servidas na raiz (/images/*.jpg)
│       ├── hero-seguranca.jpg
│       ├── instalacao-cameras.jpg
│       ├── manutencao-cameras.jpg
│       ├── monitoramento-celular.jpg
│       ├── residencia-seguranca.jpg
│       └── suporte-tecnico.jpg
├── src/
│   ├── components/              # Componentes React por seção
│   ├── data/
│   │   ├── site-content.json    # Dados em JSON (serviços, imagens, textos, contatos)
│   │   └── siteData.ts          # Utilitários de WhatsApp e máscara de telefone
│   ├── App.tsx                  # Aplicação principal
│   ├── index.css                # Tokens de tema Tailwind CSS v4
│   └── main.tsx                 # Ponto de entrada
├── .env.example                 # Variáveis de ambiente de referência
├── .gitignore                   # Arquivos ignorados no Git
├── index.html                   # HTML base, fontes e SEO
├── package.json                 # Scripts e dependências
├── tsconfig.json                # Configuração TypeScript
├── vercel.json                  # Configuração de deploy Vite SPA na Vercel
└── vite.config.ts               # Configuração Vite
```

## Comandos Locais

```bash
npm install
npm run dev
```

Validação de tipos e build de produção:

```bash
npm run lint
npm run build
```

## Subir no GitHub e Deploy na Vercel

1. Envie os arquivos para seu repositório no GitHub:
   ```bash
   git init
   git add .
   git commit -m "Estrutura completa Silva Segurança Maricá"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/silva-seguranca-marica.git
   git push -u origin main
   ```
2. Na **Vercel**, clique em **Add New Project**, selecione o repositório no GitHub e clique em **Deploy**. O arquivo `vercel.json` já configura automaticamente:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Rewrites & Cache**: rotas SPA e cache imutável para `/images/*` e `/assets/*`
3. Todas as imagens são locais (`public/images/`), copiadas para `dist/images/`, garantindo que nenhuma imagem quebre em produção.
4. Todos os botões e formulários apontam para o WhatsApp oficial **(21) 99964-7878**.
