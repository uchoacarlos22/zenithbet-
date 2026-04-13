# 🎲 ZenithBet (React Corporate iGaming) 
*Ou insira seu novo nome de projeto aqui*

> Um ecossistema de apostas e entretenimento construído do zero com React, enfatizando UX Premium, controle global de estados Complexos (Zustand) e design escalável com Tailwind CSS. 

![Aesthetic Casino Wallpaper](https://images.unsplash.com/photo-1518605368461-1ee06b297b10?auto=format&fit=crop&q=80)  
> *Substitua a imagem acima por um print real da sua tela Home.*

## 🚀 Sobre o Projeto
Este projeto não trata-se de um clone, mas sim de uma arquitetura autoral para plataformas iGaming, criada com a premissa de demonstrar **proficiência em engenharia Front-End**. A plataforma integra placares de esporte (Futebol), slots de cassino baseados em RNG e mecânicas de Bingo rastreáveis de forma elegante.

O principal desafio resolvido aqui foi a eliminação das fricções nativas e perda de dados nas múltiplas lógicas de aposta: tudo flui simultaneamente pelo store global enquanto UI interage via Toasts.

### Principais Funcionalidades
- ⚽ **Placares Esportivos e Bets:** Painel global da central de resultados e sistema de Múltiplas que calculam e descontam os Odds instantaneamente de sua carteira (React Context/Zustand).
- 🎰 **Fortune Slots (Cassino):** Máquina caça-níqueis virtual construída com animações fluidas Tailwind e lógica de *CheckWin* para Jackpots simulados!
- 🎫 **Bingo e Rifas Ponderadas:** Algoritmos em TypeScript (Randomizers e geradores de malhas) que produzem bilhetes e sorteiam dinamicamente baseados nas lógicas da Loteria Federal.
- 👤 **Extrato Bancário Reativo (Dashboard):** Um perfil completo contendo abas reativas. O painel visualiza um histórico 100% legível com as dezenas jogadas, odd apostado e status de pagamento gerado localmente pelo Zustand e preservado via `persist`.
- ⚡ **Toast Manager Customizado:** Nada de bibliotecas inchadas; notificações dinâmicas desenvolvidas in-house para transições CSS cross-application.

---

## 🛠️ Stack Tecnológica
- **Framework:** React 19 + Vite (Rápido e compatível com as features de ponta)
- **Styling:** Tailwind CSS V3 (Sistema estrito de Design Tokens para cores e Bento-grids)
- **State Management:** Zustand + LocalStorage Persistence Middleware
- **Routing:** React Router DOM V7
- **Tipagem Estrita:** TypeScript com interfaces sólidas definindo os modelos de Jogadas, Partidas de Futebol e Toast Actions.

---

## 📸 Demonstração da Interface
*Reserve este espaço para colocar os prints essenciais (Sugestões de Prints)*

1. `![Print do Painel de Resultados](/docs/placar.png)`
2. `![Print do Cassino Girando](/docs/cassino.png)`
3. `![Print do Dashboard do Perfil detalhando as Apostas](/docs/perfil.png)`

---

## 💻 Como Rodar o Projeto

Pré-requisito: Node.js V20.14+

```bash
# 1. Clone o repositório
git clone https://github.com/SeuUsuario/ZenithBet.git

# 2. Acesse a pasta do projeto
cd ZenithBet

# 3. Instale as dependências (NPM bug bypass configurado)
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra em `http://localhost:5173` e aproveite!

---

## 🧠 Arquitetura de Estado (O coração da aplicação)
Ao contrário do envio de chamadas via props (Prop Drilling), adotamos o **Zustand** para simular um "Backend de Transações Bancárias". 
Sempre que uma ação é disparada no Frontend (ex: a Função `/cassino -> Draw`), o componente passa a requisição pro Store, que avalia o saldo antes de aprovar a transação e enfileira as informações da jogada final no `state.bets`, quebrando o acoplamento do componente e facilitando auditoria e manutenção.

---
