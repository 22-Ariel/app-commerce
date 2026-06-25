import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderCart from "../component/HeaderCart.js";

// Data dummy untuk filter dan produk
const filters = [
  "All",
  "Honeycrisp Apple",
  "Sweet",
  "Woody",
  "Fresh",
  "Floral",
];
const products = [
  {
    id: "1",
    name: "Black Cherry Merlot",
    image: require("../../assets/images/candle1.png"),
  },
  {
    id: "2",
    name: "Sandalwood Vanilla",
    image: require("../../assets/images/candle2.png"),
  },
  {
    id: "3",
    name: "Ocean Breeze",
    image: require("../../assets/images/candle3.png"),
  },
  {
    id: "4",
    name: "Cinnamon Spice",
    image: require("../../assets/images/candle1.png"),
    category: "Sweet",
  },
  {
    id: "5",
    name: "Lavender Fields",
    image: require("../../assets/images/candle2.png"),
    category: "Floral",
  },
  {
    id: "6",
    name: "Fresh Linen",
    image: require("../../assets/images/candle3.png"),
    category: "Fresh",
  },
  {
    id: "7",
    name: "Apple Orchard",
    image: require("../../assets/images/candle1.png"),
    category: "Honeycrisp Apple",
  },
  {
    id: "8",
    name: "Cedarwood Path",
    image: require("../../assets/images/candle2.png"),
    category: "Woody",
  },
];

// Menghitung lebar card produk secara dinamis
const screenWidth = Dimensions.get("window").width;
const cardMargin = 10;
const screenPadding = 20;
const cardWidth = (screenWidth - screenPadding * 2 - cardMargin) / 2;

const AromaCatalogScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Efek untuk memfilter produk setiap kali filter aktif berubah
  useEffect(() => {
    if (activeFilter === "All") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) => product.category === activeFilter
      );
      setFilteredProducts(filtered);
    }
  }, [activeFilter]);

  // Komponen untuk setiap item produk di grid
  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() =>
        navigation.navigate("ProductDetail", { productId: item.id })
      }
    >
      <Image source={item.image} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header dengan Search Bar */}
      <HeaderCart
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => alert("Menu filter/sort ditekan!")}
        onSearchPress={() => alert("Tombol search ditekan!")}
      />

      {/* 2. Filter Kategori (Pills) */}
      <View style={styles.filterContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.pillButton,
              activeFilter === filter ? styles.pillActive : styles.pillInactive,
            ]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={styles.pillText}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 3. Grid Produk */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EBDD", // Cream lembut
  },
  // Filter Pills
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: screenPadding,
    paddingTop: 16,
    paddingBottom: 10,
    gap: 10,
  },
  pillButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  pillActive: {
    backgroundColor: "#A99BBD", // Warna ungu soft untuk state aktif
  },
  pillInactive: {
    backgroundColor: "#DADADA", // Abu muda
  },
  pillText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },
  // Grid Produk
  gridContainer: {
    paddingHorizontal: screenPadding,
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
  },
  productCard: {
    width: cardWidth,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginBottom: 18,
    alignItems: "center",
    // Shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: "100%",
    height: 160,
    resizeMode: "contain",
    marginBottom: 10,
  },
  productName: {
    fontSize: 15,
    fontWeight: "500",
    color: "#000",
    textAlign: "center",
  },
});

export default AromaCatalogScreen;
