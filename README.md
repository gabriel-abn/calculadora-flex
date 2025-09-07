# Calculadora Flex - React Native

Uma calculadora para comparar preços entre etanol e gasolina, desenvolvida em React Native com Expo SDK 53.

## 📱 Funcionalidades

- ✅ **Appbar do react-native-paper** - Header roxo com título "Calculadora Flex"
- ✅ **Teclado numérico** - Campos de entrada com `keyboardType="numeric"`
- ✅ **Validações e alertas** - Alertas para campos obrigatórios e valores inválidos
- ✅ **Cálculo de percentual** - Comparação entre preços de etanol e gasolina
- ✅ **Recomendação inteligente**:
  - Se ≤ 70%: Recomenda **Etanol**
  - Se > 70%: Recomenda **Gasolina**
- ✅ **Design responsivo** - Interface moderna seguindo Material Design

## 🛠️ Tecnologias Utilizadas

- **React Native** + **Expo SDK 53**
- **react-native-paper** (UI Components)
- **react-native-safe-area-context** (Safe Area)
- **expo-font** (Fontes)
- **react-native-web** (Suporte Web)

## 🚀 Como Executar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar o Projeto

```bash
# Modo desenvolvimento (QR code + opções)
npm start

# Direto no Android
npm run android

# Direto no iOS
npm run ios

# Direto no navegador
npm run web
```

### 3. Opções de Teste

- **📱 Dispositivo Móvel**: Instale o app "Expo Go" e escaneie o QR code
- **🌐 Navegador**: Pressione `w` no terminal ou use `npm run web`
- **📱 Emulador Android**: Pressione `a` no terminal ou use `npm run android`
- **📱 Simulador iOS**: Pressione `i` no terminal ou use `npm run ios`
- **🌐 Navegador**: Pressione `w` no terminal ou use `npm run web`
- **📱 Emulador Android**: Pressione `a` no terminal ou use `npm run android`
- **📱 Simulador iOS**: Pressione `i` no terminal ou use `npm run ios`

## 📋 Requisitos Implementados

### ✅ a) Appbar do react-native-paper

- Header com cor roxa (#7B2CBF)
- Título "Calculadora Flex" centralizado
- Usando componente `Appbar.Header`

### ✅ b) Teclado numérico

- Campo "Preço da Gasolina" com `keyboardType="numeric"`
- Campo "Preço do Etanol" com `keyboardType="numeric"`
- Aceitam valores decimais (vírgula ou ponto)

### ✅ c) Validações e alertas

- Alerta quando algum campo está vazio
- Alerta quando valores são zero ou inválidos
- Mensagem: "Obrigatório informar o valor da gasolina e do etanol!"

### ✅ d) Lógica de recomendação

- **Fórmula**: (Preço Etanol / Preço Gasolina) × 100
- **≤ 70%**: "X% Recomendamos o uso do Etanol"
- **> 70%**: "X% Recomendamos o uso da Gasolina"

## 🧪 Casos de Teste

### Teste 1: Etanol Vantajoso

```
Preço da Gasolina: 6.00
Preço do Etanol: 4.00
Resultado: "67% Recomendamos o uso do Etanol"
```

### Teste 2: Gasolina Vantajosa

```
Preço da Gasolina: 6.00
Preço do Etanol: 4.50
Resultado: "75% Recomendamos o uso da Gasolina"
```

### Teste 3: Validação de Campos Vazios

```
Deixar qualquer campo vazio → Alerta: "Obrigatório informar..."
```

### Teste 4: Validação de Valores Zero

```
Informar 0 em qualquer campo → Alerta de validação
```

## 📁 Estrutura do Projeto

```text
calculadora/
├── App.js              # Componente principal da calculadora
├── package.json        # Dependências e scripts
├── app.json           # Configuração do Expo
├── babel.config.js    # Configuração do Babel
├── metro.config.js    # Configuração do Metro bundler
├── README.md          # Esta documentação
└── assets/            # Pasta para assets (imagens, ícones)
```

## 🎨 Design

O visual foi desenvolvido seguindo as especificações das imagens fornecidas:

- **Cores**: Roxo (#7B2CBF) como cor principal
- **Layout**: Cards elegantes com sombra
- **Tipografia**: Fontes legíveis e hierarquia clara
- **Interação**: Botões destacados e feedback visual
- **Responsividade**: Adapta-se a diferentes tamanhos de tela

## 🔧 Comandos Úteis

```bash
# Verificar saúde do projeto
npx expo doctor

# Limpar cache
npx expo start --clear

# Build para produção
npx expo build

# Publicar no Expo
npx expo publish
```

## 🚨 Troubleshooting

### Problema: "Metro bundler não inicia"

**Solução**: `npx expo start --clear`

### Problema: "Dependências desatualizadas"

**Solução**: `npx expo install --fix`

### Problema: "Erro no Android/iOS"

**Solução**: Verificar se o emulador/simulador está executando

## 📱 Compatibilidade

- ✅ **Android** (via Expo Go ou build nativo)
- ✅ **iOS** (via Expo Go ou build nativo)
- ✅ **Web** (via react-native-web)

## 🏆 Status do Projeto

**✅ PROJETO CONCLUÍDO - 100% FUNCIONAL**

Todas as funcionalidades solicitadas foram implementadas e testadas. O projeto está pronto para uso e pode ser executado em qualquer plataforma suportada pelo Expo.
