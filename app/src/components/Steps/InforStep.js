import React, { useEffect, useState } from 'react';
import {  Platform, StyleSheet, Text, TextInput, View, Image } from 'react-native'
import {RadioButton} from 'react-native-paper'
import DateTimePicker from '@react-native-community/datetimepicker';
import { Entypo, MaterialIcons, MaterialCommunityIcons} from '@expo/vector-icons';
import {useNavigation} from '@react-navigation/native'

import Button from '../Button';
import axiosInstance from '../../helpers/axiosInstance';

export default function InforStep({ page, setPage, isLast, email }) {
  
    const [date, setDate] = useState(new Date());
    const [showDate, setShowDate] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showRetypePassword, setShowRetypePassword] = useState(false);
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [retypePassword, setRetypePassword] = useState("");
    const [address, setAddress] = useState("");
    const [isMale, setIsMale] = useState(true);
    const [color, setColor] = useState("grey");
    const [disabled, setDisabled] = useState(true);
    const [loading, setLoading] = useState(false);

    const navigation = useNavigation();

    const dynamicStyle = StyleSheet.create({
      input: {
        width: "60%",
        padding: 5,
        borderWidth: 1,
        borderColor: color,
        borderRadius: 8,
        position: "relative",
      },
    });

    const handleDateChange = (event, selectedDate) => {
      setShowDate(Platform.OS === "ios");
      selectedDate && setDate(selectedDate);
    };
    const togglePicker = () => {
      setShowDate(!showDate);
    };
    const handleVerifyPassword = () => {
      const passRegex =
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+~`\\\-={}[\]:";'<>?,./]).{8,16}$/;
      if (!passRegex.test(password) || password !== retypePassword) {
        setColor("red");
        setDisabled(true);
      } else {
        setColor("green");
        setDisabled(false);
      }
    };
    const handleNext = () => {
      setLoading(true);
      axiosInstance
        .post("/api/register", {
          email,
          password,
          dob: date,
          name,
          isMale,
          address,
        })
        .then((res) => {
          if (res.data.code === 200) {
            navigation.navigate("Login");
          }
        });
      setLoading(false);
    };
    return (
      <View style={styles.container}>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <MaterialIcons name="person" size={24} color="black" />
            <Text style={styles.text}>Name</Text>
          </View>
          <TextInput
            placeholder="Name"
            style={styles.input}
            onChangeText={setName}
          />
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <MaterialCommunityIcons
              name="gender-male"
              size={24}
              color="black"
            />
            <Text style={styles.text}>Gender</Text>
          </View>
          <View style={styles.radioContainer}>
            <RadioButton
              value={true}
              status={isMale === true ? "checked" : "unchecked"}
              onPress={() => setIsMale(true)}
            />
            <Text style={styles.text}>Male</Text>
            <RadioButton
              value={false}
              status={isMale === false ? "checked" : "unchecked"}
              onPress={() => setIsMale(false)}
            />
            <Text style={styles.text}>Female</Text>
          </View>
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <MaterialIcons name="date-range" size={24} color="black" />
            <Text style={styles.text}>Birthday</Text>
          </View>
          <TextInput
            value={date.toLocaleDateString()}
            onTouchStart={togglePicker}
            style={styles.input}
          />
          {showDate && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )}
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <MaterialIcons name="vpn-key" size={24} color="black" />
            <Text style={styles.text}>Password</Text>
          </View>
          <TextInput
            secureTextEntry={!showPassword}
            onBlur={handleVerifyPassword}
            onChangeText={setPassword}
            placeholder="Password"
            style={[styles.input, dynamicStyle.input]}
          />
          <View style={styles.hide}>
            {showPassword ? (
              <Entypo
                name="eye"
                size={24}
                color="black"
                onPress={() => setShowPassword(!showPassword)}
              />
            ) : (
              <Entypo
                name="eye-with-line"
                size={24}
                color="black"
                onPress={() => setShowPassword(!showPassword)}
              />
            )}
          </View>
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <MaterialIcons name="vpn-key" size={24} color="black" />
            <Text style={styles.text}>Retype Password</Text>
          </View>
          <TextInput
            secureTextEntry={!showRetypePassword}
            onBlur={handleVerifyPassword}
            onChangeText={setRetypePassword}
            placeholder="Retype Password"
            style={[styles.input, dynamicStyle.input]}
          />
          <View style={styles.hide}>
            {showRetypePassword ? (
              <Entypo
                name="eye"
                size={24}
                color="black"
                onPress={() => setShowRetypePassword(!showRetypePassword)}
              />
            ) : (
              <Entypo
                name="eye-with-line"
                size={24}
                color="black"
                onPress={() => setShowRetypePassword(!showRetypePassword)}
              />
            )}
          </View>
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.labelContainer}>
            <Entypo name="location-pin" size={24} color="black" />
            <Text style={styles.text}>Addresss</Text>
          </View>
          <TextInput
            placeholder="Address"
            style={styles.input}
            onChangeText={setAddress}
          />
        </View>
        <View style={styles.viewContainer}>
          <View style={styles.desc}>
            <Text style={styles.text}>
              Password must be 8-16 characters, must contain at least one digit,
              one lowercase letter, one uppercase letter, and one special
              character
            </Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            onPress={() => setPage(page - 1)}
            title="Prev"
            disable={page === 0}
          />
          <Button
            onPress={handleNext}
            title="Next"
            disable={disabled || loading}
          />
        </View>
      </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        alignContent: 'center',
        height: '100%',
    },
    viewContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
    },
    labelContainer: {
        flexDirection: 'row',
        // paddingHorizontal: 10,
    },
    text: {
        marginVertical: 5,
        marginHorizontal: 10,
    },
    inputContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    hide: {
        position: 'absolute',
        right: 10,
        top: 10
    },
    input: {
        width: '60%',
        padding: 5,
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 8,
        position: 'relative',
    },
    radioContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '60%',
    },
    desc: {
        color: '#bdc2c3',
    },
    buttonContainer: {
        flexDirection: 'row',
    },
    image: {
        width: 60,
        aspectRatio: 1,
        borderRadius: 30,
        marginRight: 10,
    },
})