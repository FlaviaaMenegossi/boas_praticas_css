# 🐾 PetLove - Website Completo

## 📋 Resumo das Funcionalidades Implementadas

### ✅ 1. Página de Apadrinhamento
- **Localização**: `src/apadrinhamento.html`
- **Funcionalidades**:
  - Guia explicativo sobre como funciona o apadrinhamento
  - Galeria de cães vira-lata disponíveis para apadrinhamento
  - Botão "Apadrinhar" em cada card que redireciona para formulário
  - Formulário personalizado com o cão selecionado
  - Opções de apadrinhamento (alimentação, veterinário, banho e tosa, etc.)
  - Envio de email automático após preenchimento

### ✅ 2. Artigos Completos do Blog
- **Artigo 1**: `src/artigo-preparacao-casa.html` - Como Preparar sua Casa para o Novo Pet
- **Artigo 2**: `src/artigo-primeiros-dias.html` - Os Primeiros 30 Dias com seu Pet Adotado
- **Artigo 3**: `src/artigo-cuidados-veterinarios.html` - Cuidados Veterinários Essenciais
- **Artigo 4**: `src/artigo-alimentacao.html` - Alimentação Adequada para seu Pet

**Características**:
- Design responsivo e profissional
- Conteúdo completo e detalhado
- Sidebar com artigos relacionados
- Call-to-action para adoção/apadrinhamento
- Links atualizados na página principal

### ✅ 3. Carrossel de Depoimentos Otimizado
- **Melhorias**:
  - Textos reduzidos para melhor visualização
  - Exibe apenas 1 depoimento por vez
  - Transição suave entre slides
  - Auto-play configurado
  - Navegação por botões e indicadores
  - Responsivo para mobile

### ✅ 4. Sistema de Carrinho de Compras Completo
- **Página de Checkout**: `src/checkout.html`
- **JavaScript**: `build/scripts/checkout.js`

**Funcionalidades**:

#### **Etapa 1 - Carrinho**:
- Visualização de produtos adicionados
- Controle de quantidade (+/-)
- Remoção de itens
- Cálculo automático de subtotal, frete e total
- Persistência no localStorage

#### **Etapa 2 - Cadastro do Usuário**:
- Dados pessoais (nome, CPF, email, telefone)
- Endereço completo de entrega
- Busca automática de endereço por CEP (integração com ViaCEP)
- Validação de campos obrigatórios

#### **Etapa 3 - Pagamento**:
- **PIX**: Geração de QR Code e código para copiar
- **Boleto Bancário**: Geração e download de boleto
- **Cartão de Crédito**: 
  - Formulário completo (número, nome, validade, CVV)
  - Parcelamento em até 12x
  - Formatação automática dos campos

#### **Etapa 4 - Confirmação**:
- Resumo do pedido
- Número do pedido gerado
- Instruções específicas para cada forma de pagamento
- Opções para continuar comprando ou voltar ao início

### ✅ 5. Animações SCSS/SASS
- **Arquivo**: `src/styles/_animations.scss`
- **Arquivo**: `src/styles/_checkout.scss`

**Animações Implementadas**:
- Fade In/Out (Up, Down, Left, Right)
- Scale In/Out
- Bounce, Pulse, Shake
- Float, Rotate, Wiggle
- Gradient Animation
- Glow Effects
- Heart Beat
- Loading Spinners
- Hover Effects (Lift, Grow, Shrink, Rotate, Glow)
- Card Hover Effects
- Button Animations
- Text Animations (Gradient, Shimmer)
- Scroll Reveal
- Stagger Animations

**Aplicações**:
- Cards de produtos com animação de entrada
- Botões com efeito ripple
- Carrossel com transições suaves
- Formulários com validação animada
- Notificações animadas
- Loading states

### 🎨 Paleta de Cores Mantida
Todas as cores originais foram preservadas:
- **Primary**: #2E236C (Roxo escuro)
- **Secondary**: #dbb6ee (Lilás claro)
- **Accent**: #a0608ddc (Rosa médio)
- **Success**: #c156ff46 (Roxo claro)
- **Warning**: #FFB3BA (Rosa claro)
- **Info**: #BFACC8 (Lilás suave)

## 📁 Estrutura de Arquivos

```
boas_praticas_css/
├── build/
│   ├── scripts/
│   │   ├── main.js (JavaScript principal)
│   │   └── checkout.js (JavaScript do checkout)
│   └── styles/
│       └── main.css (CSS compilado)
├── images/
│   ├── adocao/ (Imagens dos cães)
│   └── racas/ (Imagens das raças)
├── src/
│   ├── index (1).html (Página principal)
│   ├── apadrinhamento.html (Página de apadrinhamento)
│   ├── formulario-apadrinhamento.html (Formulário)
│   ├── checkout.html (Checkout completo)
│   ├── artigo-preparacao-casa.html
│   ├── artigo-primeiros-dias.html
│   ├── artigo-cuidados-veterinarios.html
│   ├── artigo-alimentacao.html
│   ├── scripts/
│   │   └── main.js (JavaScript fonte)
│   └── styles/
│       ├── main.scss (SCSS principal)
│       ├── _animations.scss (Animações)
│       └── _checkout.scss (Estilos do checkout)
└── README.md
```

## 🚀 Como Usar

### 1. Abrir o Site
Abra o arquivo `src/index (1).html` no navegador

### 2. Navegar pelas Funcionalidades

**Apadrinhamento**:
1. Clique em "Quero Apadrinhar" na seção de apadrinhamento
2. Escolha um cãozinho
3. Clique em "Apadrinhar"
4. Preencha o formulário
5. Selecione o que deseja apadrinhar
6. Envie o formulário

**Artigos do Blog**:
1. Role até a seção "Guia de Adoção Responsável"
2. Clique em "Ler Artigo Completo" em qualquer card
3. Leia o conteúdo completo
4. Navegue entre artigos relacionados na sidebar

**Carrinho de Compras**:
1. Adicione produtos clicando em "Adicionar ao Carrinho"
2. Clique no ícone do carrinho (🛒) no header
3. Revise os itens e quantidades
4. Clique em "Continuar para Cadastro"
5. Preencha seus dados
6. Escolha a forma de pagamento
7. Finalize a compra

### 3. Compilar SCSS (Se necessário)

```bash
# Instalar Sass globalmente
npm install -g sass

# Compilar SCSS
cd boas_praticas_css
sass src/styles/main.scss build/styles/main.css

# Compilar com watch (auto-compilação)
sass --watch src/styles/main.scss:build/styles/main.css
```

## 🎯 Funcionalidades Técnicas

### LocalStorage
- Carrinho de compras persistente
- Dados mantidos entre sessões
- Sincronização automática

### Integração de APIs
- ViaCEP para busca de endereço
- Validação de CEP em tempo real

### Responsividade
- Design mobile-first
- Breakpoints otimizados
- Grid e Flexbox

### Acessibilidade
- Labels em todos os inputs
- Contraste adequado
- Navegação por teclado

### Performance
- CSS minificado
- Imagens otimizadas
- Lazy loading

## 📱 Compatibilidade

- ✅ Chrome/Edge (Última versão)
- ✅ Firefox (Última versão)
- ✅ Safari (Última versão)
- ✅ Mobile (iOS/Android)

## 🔧 Tecnologias Utilizadas

- HTML5
- SCSS/SASS
- JavaScript (ES6+)
- CSS Grid & Flexbox
- LocalStorage API
- Fetch API
- CSS Animations
- Keyframes

## 📝 Notas Importantes

1. **Email**: O envio de email é simulado. Em produção, seria necessário integrar com um backend (PHP, Node.js, etc.)

2. **Pagamentos**: Os pagamentos são simulados. Em produção, seria necessário integrar com gateways como Mercado Pago, PagSeguro, etc.

3. **Imagens**: As imagens dos cães são placeholders. Substitua por fotos reais dos animais.

4. **CEP**: A busca de CEP funciona apenas com CEPs válidos do Brasil.

## 🎨 Customização

### Alterar Cores
Edite as variáveis no arquivo `src/styles/main.scss`:

```scss
$primary-color: #2E236C;
$secondary-color: #dbb6ee;
$accent-color: #a0608ddc;
```

### Adicionar Animações
Adicione novas animações em `src/styles/_animations.scss`

### Modificar Checkout
Edite `src/checkout.html` e `build/scripts/checkout.js`

## 🐛 Troubleshooting

**Problema**: Carrinho não salva itens
- **Solução**: Verifique se o localStorage está habilitado no navegador

**Problema**: CEP não encontrado
- **Solução**: Verifique a conexão com internet e se o CEP é válido

**Problema**: Animações não funcionam
- **Solução**: Certifique-se de que o CSS foi compilado corretamente

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através do formulário de contato no site.

---

**Desenvolvido com ❤️ para PetLove**
