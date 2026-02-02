import { Server } from 'socket.io';
// import  from './index.js';
import { createServer } from 'http';
const server = createServer();

const io = new Server(server);

// io.on('connect', (socket) => {
//     console.log(`Socket ID: ${socket.id} form socket-server`);
// });

export default { server, io };
