const { PeerServer } = require('peer')
const port = Number(process.env.PORT || 9000)
PeerServer({ port, host: '0.0.0.0', path: '/', key: 'peerjs', proxied: true, allow_discovery: false }, () => console.log('Vertigo PeerServer ativo'))
