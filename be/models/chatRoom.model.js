import { Schema, model } from 'mongoose';
import { messageSchema } from "./message.model.js";

const chatRoomSchema = new Schema(
  {
    member: [String],
    message: [messageSchema],
  },
  { timestamps: true }
);

const ChatRoom = model('ChatRoom', chatRoomSchema);
export default ChatRoom;