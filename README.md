# Base de Conhecimento - Imersão Dev Google Alura

Uma aplicação web interativa para consultar informações sobre linguagens de programação, frameworks e tecnologias.

🌐 **[Ver Demo ao Vivo](https://rodrigomvs123.github.io/RodrigoMvs123-Imersao-Dev-Google-Alura/)**

## Sobre o Projeto

Este projeto foi desenvolvido durante a Imersão Dev da Google e Alura. A aplicação permite buscar e visualizar informações sobre diversas tecnologias de programação, incluindo descrição, ano de criação e links para documentação oficial.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- JSON (base de dados)

## Estrutura do Projeto

```
├── index.html      # Página principal
├── style.css       # Estilos da aplicação
├── script.js       # Lógica e funcionalidades
└── data.json       # Base de dados com informações das tecnologias
```

## Como Executar o Projeto Localmente

### Opção 1: Usando Live Server (Recomendado)

1. Instale a extensão Live Server no VS Code:
   - Abra o VS Code
   - Vá em Extensions (Ctrl+Shift+X)
   - Procure por "Live Server"
   - Clique em "Install"

2. Abra o projeto no VS Code

3. Clique com o botão direito no arquivo `index.html`

4. Selecione "Open with Live Server"

5. O navegador abrirá automaticamente em `http://127.0.0.1:5500/index.html`

### Opção 2: Abrindo Diretamente no Navegador

1. Clique duas vezes no arquivo `index.html`

2. O arquivo será aberto no seu navegador padrão

## Como Usar

1. Digite o nome de uma linguagem de programação ou tecnologia no campo de busca
2. Clique no botão "Buscar" ou comece a digitar para busca automática
3. Os resultados serão exibidos em cards com informações relevantes
4. Clique em "Saiba mais" para acessar a documentação oficial

## Funcionalidades

- Busca em tempo real por nome de tecnologia
- Busca por descrição e tags relacionadas
- Interface responsiva e moderna
- Cards informativos com links para documentação oficial
- Design dark mode inspirado no Google

## Deploy no GitHub Pages

Este projeto está configurado para deploy automático no GitHub Pages através da branch `gh-pages`.

Para fazer deploy:

```bash
git checkout gh-pages
git add .
git commit -m "Update GitHub Pages"
git push origin gh-pages
```

Depois, configure o GitHub Pages nas configurações do repositório para usar a branch `gh-pages` como fonte.

## Autor

Rodrigo MVS

## Licença

Este projeto foi desenvolvido para fins educacionais durante a Imersão Dev Google Alura.
