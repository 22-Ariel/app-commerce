import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

const SearchHeader = ({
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
          <Feather name="menu" size={20} color="#212121" />
        </TouchableOpacity>
        <TextInput
          placeholder={placeholder}
          style={styles.searchInput} // Warna placeholder diatur di sini
          placeholderTextColor="#4C4C4C"
        />
        <TouchableOpacity onPress={onSearchPress} style={styles.iconButton}>
          <Feather name="search" size={20} color="#212121" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 20, // Sesuai desain, lebih banyak ruang di atas
    paddingBottom: 10,
    backgroundColor: "#F4EBDD", // Warna background halaman (Cream lembut)
  },
  backButton: {
    marginRight: 10,
    padding: 5, // Area sentuh lebih besar
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E3D8F2", // Ungu pastel
    borderRadius: 30, // Radius penuh
    paddingHorizontal: 18,
    height: 50, // Tinggi sesuai desain (48-52px)
  },
  iconButton: {
    padding: 5,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 12,
    fontSize: 15,
    color: "#000",
  },
});

export default SearchHeader;
