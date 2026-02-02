import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import { GlobalContext } from '../../context/Provider';
dayjs.extend(relativeTime);

export default function Message({ message }) {
    const {authState} = useContext(GlobalContext);
    const isMyMessage = () => {
        return message.from === authState.data.user._id;
    };

    return (
        <View style={[
            styles.container,
            {
                backgroundColor: isMyMessage() ? '#2196f3' : 'white',
                alignSelf: isMyMessage() ? 'flex-end' : 'flex-start',
            }
        ]}>
            <Text style={styles.message}>{message.content.message}</Text>
            <Text style={styles.time}>{dayjs(message.createdAt).fromNow()}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        margin: 5,
        padding: 10,
        borderRadius: 10,
        maxWidth: "80%",
        // Shadows
        shadowColor: '#fff',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 20,
        shadowRadius: 1.0,

        // elevation: 1,
        opacity: 1
    },
    message: {
        fontSize: 16,
        color: "#000",
    },
    time: {
        alignSelf: "flex-end",
        color: "#0f0f0f",
    },
})