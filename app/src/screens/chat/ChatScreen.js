import React, { useEffect, useContext } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, FlatList, StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import InputBox from "../../components/InputBox";
import Message from "../../components/Message";

import background from "../../../assets/img/background.png";

import { GlobalContext } from "../../context/Provider";
import axiosInstance from "../../helpers/axiosInstance";
import socket from "../../helpers/socket";

export default function ChatScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { authState, authDispatch } = useContext(GlobalContext);
  const [message, setMessage] = React.useState([]);
  const [room, setRoom] = React.useState('');

  socket.on('send room data', (data) => {
    setMessage(data.message)
  })
  useEffect(() => {
    const fetchMess = async () => {
      const result = await axiosInstance.post(`/api/find/room`, {
        sender: authState.data.user._id,
        receiver: route.params.id,
      });
      if (result.data.code === 400) {
        const result2 = await axiosInstance.post(`/api/create/room`, {
          sender: authState.data.user._id,
          receiver: route.params.id,
        });
        setRoom(result2.data.room._id);
        setMessage(result2.data.room.message);
      } else {
        setRoom(result.data.room._id);
        setMessage(result.data.room.message);
      }
    };
    fetchMess();
  }, [authState.data.user._id]);
  useEffect(() => {
    navigation.setOptions({ title: route.params.name });
  }, [route.params]);
  return (
    <View style={styles.background}>
      <ImageBackground source={background} resizeMode="cover" style={{width: '100%', height: '100%'}}>
        <LinearGradient
          colors={["#ee7752", "#e73c7e", "#23a6d5", "#23d5ab"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{width: '100%', height: '100%'}}
        >
          <FlatList
            data={message}
            renderItem={({ item }) => <Message message={item} />}
            // inverted={true}
          />
        </LinearGradient>
      </ImageBackground>
      <InputBox
        receiverId={route.params.id}
        senderId={authState.data.user._id}
        roomId={room}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    opacity: 0.5,
  },
});
