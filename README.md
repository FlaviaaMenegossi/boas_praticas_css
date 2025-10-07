# PetLove - Site de E-commerce e Adoção de Pets

## Descrição

Site completo para e-commerce de produtos para pets com seções dedicadas à adoção responsável de cães. O projeto inclui funcionalidades modernas, design responsivo e animações CSS.

## Novas Funcionalidades Implementadas

### 🏆 Histórias de Sucesso
- Seção com depoimentos de adoções bem-sucedidas
- Layout "antes e depois" com imagens
- Depoimentos inspiradores de famílias adotantes

### 🤝 Sistema de Apadrinhamento
- Explicação do processo de apadrinhamento à distância
- Benefícios detalhados do programa
- Call-to-action para participação

### 🐕 Galeria de Cães para Adoção
- 5 cães vira-lata disponíveis para adoção
- Informações detalhadas de cada animal (idade, porte, temperamento)
- Botões "Quero Adotar" que direcionam para formulário

### 📝 Formulário de Adoção
- Página dedicada (`adocao-contato.html`) para processo de adoção
- Formulário completo com validações
- Captura automática do pet selecionado via URL
- Formatação automática de CPF, telefone e CEP

### 📚 Blog de Adoção Responsável
- 6 artigos sobre cuidados com pets adotados
- Categorias: Preparação, Adaptação, Saúde, Nutrição, Comportamento, Conscientização
- Design de cards moderno com metadados

### 🎠 Carrossel de Depoimentos
- Carrossel automático que muda a cada 4 segundos
- Navegação manual com setas e indicadores
- Suporte a touch/swipe em dispositivos móveis
- Pausa automática ao passar o mouse

## Estrutura do Projeto

```
petlove-site/
├── src/
│   ├── index (1).html          # Página principal
│   ├── adocao-contato.html     # Formulário de adoção
│   ├── racas.html              # Página de raças
│   ├── scripts/
│   │   └── main.js             # JavaScript principal
│   └── styles/
│       └── main.scss           # Estilos SCSS
├── build/
│   ├── scripts/
│   │   └── main.js             # JavaScript compilado
│   └── styles/
│       └── main.css            # CSS compilado
├── images/
│   ├── adocao/                 # Imagens dos cães para adoção
│   │   ├── cao1.jpg
│   │   ├── cao2.jpg
│   │   ├── cao3.jpg
│   │   ├── cao4.jpg
│   │   └── cao5.jpg
│   └── racas/                  # Imagens das raças
└── README.md
```

## Funcionalidades Técnicas

### CSS/SCSS
- **Variáveis globais** para cores, tipografia e espaçamentos
- **Mixins responsivos** para diferentes breakpoints
- **Animações CSS** (fadeInUp, slideInLeft, slideInRight, pulse)
- **Gradientes** e efeitos visuais modernos
- **Grid layouts** responsivos
- **Hover effects** e micro-interações

### JavaScript
- **Carrossel automático** com controles manuais
- **Formulário de adoção** com validações e formatação
- **Navegação suave** entre seções
- **Modal do carrinho** de compras
- **Notificações** de feedback
- **Suporte touch** para dispositivos móveis

### Design Responsivo
- **Mobile-first** approach
- **Breakpoints**: 576px, 768px, 992px, 1200px, 1400px
- **Grid flexível** que se adapta a diferentes telas
- **Imagens responsivas** com object-fit
- **Tipografia escalável**

## Paleta de Cores

- **Primary**: #2E236C (Roxo escuro)
- **Secondary**: #dbb6ee (Lilás claro)
- **Accent**: #a0608ddc (Rosa)
- **Success**: #c156ff46 (Verde menta)
- **Warning**: #FFB3BA (Rosa claro)
- **Info**: #BFACC8 (Lilás suave)

## Como Usar

1. **Abrir o site**: Acesse `src/index (1).html` no navegador
2. **Navegar pelas seções**: Use o menu ou scroll para explorar
3. **Adotar um pet**: 
   - Vá para a seção "Cães Disponíveis para Adoção"
   - Clique em "Quero Adotar" no pet desejado
   - Preencha o formulário de adoção
4. **Explorar produtos**: Adicione itens ao carrinho na seção de produtos

## Requisitos de Adoção

- Ser maior de 18 anos
- Ter renda comprovada
- Residir em casa própria ou ter autorização do proprietário
- Comprometer-se com os cuidados veterinários
- Permitir visita prévia ao local onde o animal ficará

## Tecnologias Utilizadas

- **HTML5** semântico
- **SCSS/CSS3** com animações e grid
- **JavaScript ES6+** vanilla
- **Sass** para compilação de estilos
- **Design responsivo** mobile-first
- **Acessibilidade** com ARIA labels

## Melhorias Implementadas

1. **UX/UI aprimorada** com animações suaves
2. **Funcionalidade completa** de adoção
3. **Carrossel interativo** nos depoimentos
4. **Formulários inteligentes** com validação
5. **Design consistente** em todas as seções
6. **Performance otimizada** com lazy loading de imagens
7. **Acessibilidade** melhorada com navegação por teclado

## Próximos Passos Sugeridos

- Integração com backend para processar formulários
- Sistema de login para acompanhar adoções
- Chat online para suporte
- Integração com redes sociais
- Sistema de pagamento para produtos
- Dashboard administrativo para gerenciar pets

---

**Desenvolvido com ❤️ para conectar pets e famílias**
