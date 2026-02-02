import { useContext, useEffect, useState } from "react";
import { FlatList } from "react-native";
import ChatListItem from "../../components/ChatListItem";
import socket from './../../helpers/socket';
import { GlobalContext } from './../../context/Provider';

const ChatsScreen = () => {
    const { authState: {data: { user }} } = useContext(GlobalContext);
    const [chatRooms, setChatRooms] = useState([]);

    useEffect(() => {
        socket.emit('client get all room', {userId: user._id} );
        socket.on('server send all room', (data) => {
            const res = data.map(item => {
                return {...item, user: item.user.filter(item => item !== null)}   
            })
            setChatRooms(res);
        })
        return () => {
            socket.off('event');
        };
    }, [])
    return <FlatList data={chatRooms} renderItem={({ item }) => <ChatListItem chat={item} />} />
};

export default ChatsScreen;