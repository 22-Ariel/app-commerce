import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

const HeaderCart = ({
  onBackPress,
  onMenuPress,
  onSearchPress,
  placeholder = "Aroma hari ini",
}) => {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
        <Feather name="arrow-left" size={24} color="#000" />
      </TouchableOpacity>
      <View style={styles.searchContainer}>
        <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
          <Feather name="menu" size={20} color="#4C4C4C" />
        </TouchableOpacity>
        <TextInput
          placeholder={placeholder}
          style={styles.searchInput}
          placeholderTextColor="#4C4C4C"
        />
        <TouchableOpacity onPress={onSearchPress} style={styles.iconButton}>
          <Feather name="search" size={20} color="#4C4C4C" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10, // Mengurangi padding atas, karena SafeAreaView akan menangani status bar
    paddingBottom: 10,
    backgroundColor: "#F4EBDD", // Cream lembut
  },
  backButton: {
    marginRight: 12,
    padding: 5, // Menambah area sentuh
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E3D8F2", // Ungu pastel
    borderRadius: 30, // Radius besar untuk bentuk pill
    height: 50,
    paddingHorizontal: 18,
  },
  iconButton: {
    padding: 5,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 12,
    fontSize: 15,
    color: "#000",
    fontWeight: "500",
  },
});

export default HeaderCart;
