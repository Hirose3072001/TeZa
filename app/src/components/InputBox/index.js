import React, { useState } from "react";
import { View, StyleSheet, TextInput } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import socket from "../../helpers/socket";

export default function InputBox({ receieverId, senderId, roomId }) {
  const route = useRoute();
  const [message, setMessage] = useState("");
  const handleSendMessage = () => {
    socket.emit('send message', {message, receieverId: route.params.id, senderId, roomId})
    setMessage("");
  };
  return (
    <SafeAreaView edges={["bottom"]} style={styles.container}>
      <MaterialIcons name="image" size={24} color="#2a7bcb" />
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        multiline
      />
      <MaterialIcons
        name="send"
        style={styles.send}
        size={24}
        color="white"
        onPress={handleSendMessage}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
  },
  input: {
    flex: 1,
    fontSize: 18,
    backgroundColor: "white",
    padding: 5,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#d4d4d4",
    backgroundColor: "#fff",
  },
  send: {
    backgroundColor: "#2a7bcb",
    padding: 7,
    borderRadius: 15,
    overflow: "hidden",
  },
});
