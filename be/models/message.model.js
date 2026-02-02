import { Schema, model } from "mongoose";


export const messageSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
    },
    content: {
      message: String,
    },
    from: String,
    to: String,
  },
  { timestamps: true }
);


const Message = model("Message", messageSchema);
export default Message;