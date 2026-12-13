Vertigo V32 | Render
1. Extrai o ZIP. Coloca package.json e server.cjs na raiz de um repositório GitHub.
2. No Render, escolhe New > Web Service e liga o repositório.
3. Escolhe Node e usa npm install para Build Command e npm start para Start Command.
4. Faz o deploy. Aguarda pelo estado Live. Copia o endereço público HTTPS.
5. Cada jogador abre o Vertigo V32 no navegador, carrega em 8 e cola o mesmo endereço em Servidor Render.
6. Um jogador escolhe Criar sala e envia o código aos outros. Os restantes usam Entrar.
O servidor trata da ligação inicial via PeerJS. Os jogadores usam WebRTC para comunicar. O anfitrião mantém o jogo aberto.
