import {
  createChatRoom,
  findAllChatRoom,
  findChatRoom,
} from "../services/message.service.js";
import { findUserById } from "../services/user.service.js";

export const CreateRoomController = async (req, res) => {
  const { sender, receiver } = req.body;
  const room = await createChatRoom([sender, receiver]);

  return res.status(200).json({code: 200,  room });
};

export const FindRoomController = async (req, res) => {
  const { sender, receiver } = req.body;
  const room = await findChatRoom([sender, receiver]);
  if (room.length > 0) {
    const { member, ...other } = room[0]._doc;
    const memberS = member.forEach(async (item) => {
      const user = await findUserById(item);
      const { password, ...other } = user._doc;
      return { id: other._id, name: other.name, image: other.image };
    });
    // console.log("memberS: ", memberS);
    return res
      .status(200)
      .json({ code: 200, room: { ...other, member: memberS } });
  } else {
    return res.status(200).json({ code: 400, message: "Room not found" });
  }
};

export const FindAllRoomController = async (req, res) => {
  const rooms = await findAllChatRoom();
  const roomsS = rooms.map((item) => {
    const { member, ...other } = item._doc;
    const memberS = member.map(async (item) => {
      const user = await findUserById(item);
      return user;
    });
    return { ...other, member: memberS };
  });
  return res.status(200).json({ roomsS });
};
