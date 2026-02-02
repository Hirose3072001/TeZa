import express from 'express';
import { createServer, Agent } from 'http';
import { Server } from 'socket.io';

import cookieParser from 'cookie-parser';
import cors from 'cors';
import 'dotenv/config';
import fileUpload from 'express-fileupload';

import configViewEngine from './config/viewEngine.js';
import initWebRoutes from './routes/index.router.js';

import connetDB from './config/db.js';
import { findAllChatRoomWithMemberId, updateChatRoom } from './services/message.service.js';
import { findUserById } from './services/user.service.js';

connetDB();
const app = express();
app.set('trust proxy', true);
// app.use(cors(corsOptions));
let httpServer = createServer(app);
let io = new Server(httpServer, {
    method: 'GET',
    agent: Agent({ keepAlive: true }),
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
        credentials: true,
        transports: ['websocket', 'polling'],
    },
    // allowEIO3: true,
});
io.on('connection', (socket) => {
    console.log(`user ${socket.id} has connected`);
    io.to(socket.id).emit('your id', socket.id);
    socket.on('send message', async(data) => {
        const roomU = await updateChatRoom(data.roomId, {type: 'text', content: {message: data.message}, from: data.senderId, to: data.receieverId});
        socket.emit('send room data', roomU);
    })
    socket.on('client get all room', async (data) => {
        const roomA = await findAllChatRoomWithMemberId(data.userId);
        const listRoom = await Promise.all(roomA.map( async (item) => {
            const {member, ...other} = item._doc;
            const memberS = await Promise.all(member.map(async (item) => {
                if(item !== data.userId) {
                    const user = await findUserById(item);
                    const {password, last3Time, _id, name, image} = user._doc;
                    return {_id, name, image};
                }
            }).filter(item => typeof item !== 'undefined'))
            return {_id: item._id, user: memberS, lastMessage: item.message[item.message.length - 1]};
        }))
        socket.emit('server send all room', listRoom);
    })
    socket.on('client get user infor', async ({userId}) => {
        const user = await findUserById(userId);
        const {password, ...other} = user._doc; 
        socket.emit('server send user infor', {data: other});
    })
});
// export const getIO = () => io;

app.use((req, res, next) => {
  req.io = io;
  next();
});
app.use(cors());
app.use(fileUpload());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
configViewEngine(app);

initWebRoutes(app);

const PORT = process.env.PORT || 3001;
app.get('/', (req, res) => {
    res.send('hello api');
});

httpServer.listen(PORT, (err) => {
    if (err) console.log(`Error when start server: ${err}`);
    console.log(`Server is running at port ${PORT}`);
});

