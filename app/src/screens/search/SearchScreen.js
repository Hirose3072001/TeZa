import React, { useState, useEffect, useContext } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import useDebounce from "../../hook/useDebounce";
import axiosInstance from "../../helpers/axiosInstance";
import { GlobalContext } from "../../context/Provider";

export default function SearchScreen() {
  const { authState, authDispatch } = useContext(GlobalContext);

  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();

  const debounceed = useDebounce(searchValue, 1000);

  useEffect(() => {
    if (!debounceed.trim()) {
      setSearchResults(false);
      return;
    }
    const fetchApi = async () => {
      setIsLoading(true);
      const result = await axiosInstance.get(`/api/search`, {
        params: {
          name: debounceed,
        },
      });
      const users = result.data.user.filter(
        (item) => item._id !== authState.data.user._id
      );
      setSearchResults(users);
      setIsLoading(false);
    };
    fetchApi();
  }, [debounceed]);
  const handleSearch = (val) => {
    if (searchValue.length === 0 && val.trim() === "") {
      return;
    }
    setSearchValue(val);
  };
  const isArr = (arr) => {
    return Array.isArray(arr);
  };
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Text style={styles.label}>Search</Text>
        <TextInput
          placeholder="Search"
          onChangeText={handleSearch}
          value={searchValue}
          style={styles.input}
        />
      </View>
      <View style={styles.divider}></View>
      {searchResults ? (
        <View style={styles.result}>
          {!isLoading ? (
            isArr(searchResults) && searchResults.length > 0 ? (
              searchResults.map((result) => (
                <Pressable
                  key={result?._id}
                  style={styles.viewContainer}
                  onPress={() =>
                    navigation.navigate("Chat", {
                      id: result?._id,
                      name: result?.name,
                    })
                  }
                >
                  <Image source={{ uri: result?.image }} style={styles.image} />
                  <Text style={styles.text}>{result?.name}</Text>
                </Pressable>
              ))
            ) : (
              <Text>No result found</Text>
            )
          ) : (
            <Text>Loading...</Text>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  searchContainer: {
    display: "flex",
    flexDirection: "row",
  },
  label: {
    marginVertical: 10,
    marginRight: 10,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "black",
    marginVertical: 10,
  },
  input: {
    width: "80%",
    padding: 5,
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 8,
  },
  viewContainer: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
  },
  image: {
    width: 60,
    aspectRatio: 1,
    borderRadius: 30,
    marginRight: 10,
  },
  text: {
    fontSize: 20,
  },
});
