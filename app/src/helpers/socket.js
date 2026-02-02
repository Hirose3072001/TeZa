import { io } from 'socket.io-client';
import SERVER_URL  from '../constant/sever';
const socket = io.connect(SERVER_URL);
export default socket;