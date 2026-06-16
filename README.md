# INFOTEC 2025 - Edição Pokémon Futurista

Um protótipo funcional, responsivo e completo do site da INFOTEC 2025 com temática de **Pokémon Futuristas** (Paradoxo do Futuro de Pokémon Violet).

## 📋 Conteúdo dos Arquivos

Este pacote contém três arquivos principais:

- **index.html** - Estrutura semântica e acessível do site
- **styles.css** - Estilização completa com tema Pokémon futurista
- **script.js** - Funcionalidades interativas e comportamentos dinâmicos

## 🎨 Design & Temática

### Paleta de Cores Neon Futurista
- **Cyan Neon**: `#00f2ff` - Cor primária, remete ao Miraidon
- **Magenta Violet**: `#bc00ff` - Cor secundária, energia Paradoxo
- **Electric Yellow**: `#f9ff00` - Acento terciário, tipo elétrico
- **Electric Blue**: `#0080ff` - Cor complementar
- **Fundo Escuro**: `#0a0b10` - Tema dark/cyberpunk

### Pokémon Futuristas Selecionados
| Categoria | Pokémon | Justificativa |
|-----------|---------|---------------|
| Hero | **Miraidon** | Ícone do futuro e tecnologia |
| Web | **Iron Bundle** | Estética robótica e versatilidade |
| Jogos | **Iron Moth** | Design futurista e cores vibrantes |
| Python | **Iron Hands** | Força bruta e estética de hardware |
| Geral | **Iron Valiant** | Fusão de lógica e combate (IA) |

### Tipografia
- **Display**: Orbitron, Rajdhani (fontes geométricas futuristas)
- **Body**: Inter, Roboto (fontes limpas e legíveis)

## ✨ Melhorias Implementadas

### 1. **Glassmorphism**
Cartões com fundo semi-transparente (5% de opacidade) e desfoque (backdrop-filter: blur(10px)) para criar profundidade e elegância.

### 2. **Animações de Entrada**
- Elementos surgem com `fadeInUp` conforme o scroll
- Stagger de 100ms entre itens para efeito em cascata
- Animações suaves com `ease-out` para sensação responsiva

### 3. **Efeitos Neon Glow**
- Bordas e botões brilham ao passar o mouse
- Sombras de caixa com cores neon para destaque
- Logo com animação de pulso contínuo

### 4. **Fundo Animado**
- Padrão de grade digital que se move continuamente
- Partículas flutuantes com opacidade variável
- Cria sensação de profundidade e movimento

### 5. **Menu Responsivo**
- Menu hamburger em dispositivos móveis
- Transições suaves ao abrir/fechar
- Fechar automaticamente ao clicar em um link

### 6. **Filtro de Projetos Interativo**
- Botões de filtro com feedback visual
- Animação de fade-in ao filtrar projetos
- Suporta filtros por categoria (Web, Jogos, Python)

### 7. **Formulário de Contato**
- Validação de e-mail em tempo real
- Feedback visual ao focar nos campos
- Mensagem de sucesso personalizada

### 8. **Scroll Suave**
- Navegação com scroll suave entre seções
- Atalhos de teclado (1-4) para navegar
- Destaque automático do link de navegação ativo

### 9. **Responsividade Completa**
- Mobile-first design
- Breakpoints em 768px e 480px
- Ajuste automático de fontes e espaçamento

### 10. **Acessibilidade**
- Semântica HTML5 correta
- ARIA labels para elementos interativos
- Suporte a navegação por teclado
- Contraste de cores adequado (WCAG AA)

## 🚀 Como Usar

### Instalação Rápida

1. **Extraia os arquivos** em uma pasta do seu computador
2. **Abra o arquivo `index.html`** em um navegador web
3. Pronto! O site funcionará completamente offline

### Estrutura de Pastas (Recomendada)
```
seu-projeto/
├── index.html
├── styles.css
├── script.js
└── README.md
```

### Personalizações

#### Mudar Cores
Edite as variáveis CSS no início do arquivo `styles.css`:
```css
:root {
  --color-cyan: #00f2ff;
  --color-magenta: #bc00ff;
  --color-yellow: #f9ff00;
  /* ... */
}
```

#### Adicionar Projetos
No arquivo `index.html`, adicione um novo cartão no grid de projetos:
```html
<div class="project-card glass" data-category="web">
  <div class="project-header">
    <div class="pokemon-badge">Seu Pokémon</div>
    <span class="project-tag tag-web">Seu Tag</span>
  </div>
  <h3 class="project-title">Título do Projeto</h3>
  <p class="project-description">Descrição do projeto...</p>
  <a href="#" class="project-link">Acessar Dex (GitHub) →</a>
</div>
```

#### Mudar Fonte
Adicione um link do Google Fonts no `<head>` do HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

Depois atualize a variável CSS:
```css
--font-family-display: "Poppins", sans-serif;
```

## 📱 Responsividade

O site foi testado e otimizado para:
- **Desktop**: 1280px+ (layout completo)
- **Tablet**: 768px - 1279px (grid adaptado)
- **Mobile**: até 480px (layout em coluna única)

## ⌨️ Atalhos de Teclado

- **1** - Ir para "Início"
- **2** - Ir para "O Evento"
- **3** - Ir para "Exposições"
- **4** - Ir para "Contato"
- **ESC** - Fechar menu mobile

## 🔧 Funcionalidades JavaScript

### Scroll Header
O header muda de estilo após 50px de scroll, adicionando mais opacidade e sombra.

### Mobile Menu
Toque no ícone de menu para abrir/fechar. Fecha automaticamente ao clicar em um link.

### Filter Projects
Clique nos botões de filtro para mostrar apenas projetos de uma categoria específica.

### Form Validation
O formulário valida:
- Campos vazios
- Formato de e-mail válido
- Exibe mensagem de sucesso personalizada

### Intersection Observer
Elementos aparecem com animação conforme entram na viewport, criando efeito de revelação.

## 🎯 Performance

- **Sem dependências externas** - Funciona 100% com HTML, CSS e JavaScript vanilla
- **Tamanho reduzido** - Arquivos leves e otimizados
- **Lazy loading** - Suporte para carregamento preguiçoso de imagens
- **Animações GPU** - Usa apenas `transform` e `opacity` para melhor performance

## 🌐 Compatibilidade

Testado e funcionando em:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notas Importantes

### Fontes
O site usa fontes do sistema como fallback. Para melhor visual, considere adicionar:
- Google Fonts: Orbitron, Rajdhani, Inter
- Ou qualquer fonte geométrica de sua preferência

### Imagens
Para adicionar imagens de Pokémon, use URLs diretas ou adicione a pasta `images/` com os arquivos.

### Deploy
Para publicar o site:
1. **GitHub Pages** - Faça upload dos arquivos para um repositório
2. **Netlify** - Arraste e solte a pasta
3. **Vercel** - Conecte seu repositório
4. **Servidor próprio** - Copie os arquivos para seu servidor web

## 🐛 Troubleshooting

### Menu não abre no mobile
Verifique se o JavaScript está habilitado no navegador.

### Cores não aparecem corretas
Limpe o cache do navegador (Ctrl+Shift+Delete ou Cmd+Shift+Delete).

### Animações lentas
Desabilite extensões do navegador que possam interferir com performance.

## 📞 Suporte

Para dúvidas ou sugestões sobre o design:
- Consulte o arquivo `design_plan.md` para mais detalhes
- Revise os comentários no CSS para entender cada seção
- Teste em diferentes dispositivos para garantir responsividade

## 📄 Licença

Este projeto foi desenvolvido para a INFOTEC 2025 - Etec Darcy Pereira de Moraes.

---

**Desenvolvido com foco em Inovação, Tecnologia e Evolução.**

Pokémon é marca registrada da Nintendo/Game Freak. Este projeto é apenas para fins educacionais.
