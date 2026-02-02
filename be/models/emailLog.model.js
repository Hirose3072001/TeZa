import { Schema, model } from "mongoose";

const emailLogSchema = new Schema(
  {
    accepted: [String],
    envelopeTime: Number,
    messageTime: Number,
    messageSize: Number,
    response: String,
    envelope: Object,
    messageId: String,
  },
  { timestamps: true }
);

const EmailLog = model("EmailLog", emailLogSchema);

export default EmailLog;
