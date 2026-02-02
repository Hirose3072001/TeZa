import ChatRoom from "../models/chatRoom.model.js";

export const createChatRoom = async (member) => {
  try {
    const chatRoom = await ChatRoom.create({ member, message: [] });
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
};

export const findChatRoom = async (member) => {
  try {
    const chatRoom = await ChatRoom.find({ member: {$all: member}, isGroup: false});
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
};
export const findChatRoomById = async (_id) => {
  try {
    const chatRoom = await ChatRoom.findOne({ _id });
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
}
export const findAllChatRoom = async () => {
  try {
    const chatRoom = await ChatRoom.find({});
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
};
export const updateChatRoom = async (_id, message) => {
  try {
    const chatRoomU = await ChatRoom.updateOne(
      { _id },
      { $push: { message } }
    );
    let chatRoom;
    if (chatRoomU.modifiedCount === 1) {
      chatRoom = await ChatRoom.findOne({ _id });
    }
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
};

export const findAllChatRoomWithMemberId = async (id) => {
  try {
    const chatRoom = await ChatRoom.find({ member: {$all: id}, isGroup: false});
    return chatRoom;
  } catch (err) {
    console.log(err);
    return false;
  }
}