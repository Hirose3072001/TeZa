import EmailLog from "../models/emailLog.model.js";

export const createEmailLog = async (log) => {
  try {
    const emailLog = await EmailLog.create(log);
    return emailLog;
  } catch (err) {
    console.log(err);
    return false;
  }
};
