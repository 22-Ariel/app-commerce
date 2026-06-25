import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import axios from "axios";

// Data dummy untuk filter kategori (diambil dari AromaCatalogScreen)
const categoryFilters = [
  "All",
  "Honeycrisp Apple",
  "Sweet",
  "Woody",
  "Fresh",
  "Floral",
];

// Data dummy untuk produk
const [products, setProducts] = useState([]);[
  {
    id: "1",
    name: "Black Cherry Merlot",
    image: require("../../assets/images/candle1.png"),
    isNew: false,
    price: 180000,
  },
  {
    id: "2",
    name: "Lavender Rose",
    image: require("../../assets/images/candle2.png"),
    isNew: false,
    price: 175000,
    category: "Floral",
  },
  {
    id: "3",
    name: "Midnight Blue Citrus",
    image: require("../../assets/images/candle11.png"),
    isNew: true,
    price: 190000,
    category: "Fresh",
  },
  {
    id: "4",
    name: "Winter",
    image: require("../../assets/images/candle12.png"),
    isNew: true,
    price: 165000,
    category: "Sweet",
  },
  // Tambahan produk "Terpopuler"
  {
    id: "5",
    name: "Pumpkin Apple",
    image: require("../../assets/images/candle3.png"),
    isNew: false,
    price: 200000,
  },
  {
    id: "6",
    name: "Fireside",
    image: require("../../assets/images/candle6.png"),
    isNew: false,
    price: 150000,
  },
  {
    id: "7",
    name: "Salted Caramel",
    image: require("../../assets/images/candle5.png"),
    isNew: false,
    price: 180000,
    category: "Salted Caramel",
  },
  {
    id: "8",
    name: "Paris Cafe",
    image: require("../../assets/images/candle7.png"),
    isNew: false,
    price: 195000,
    category: "Woody",
  },
  // Tambahan produk "Baru"
  {
    id: "9",
    name: "Leaves",
    image: require("../../assets/images/candle8.png"),
    isNew: true,
    price: 170000,
  },
  {
    id: "10",
    name: "Endless Weekend",
    image: require("../../assets/images/candle9.png"),
    isNew: true,
    price: 160000,
  },
  {
    id: "11",
    name: "Eucalyptus Mint",
    image: require("../../assets/images/candle3.png"),
    isNew: true,
    price: 185000,
  },
  {
    id: "12",
    name: "Flanel",
    image: require("../../assets/images/candle10.png"),
    isNew: true,
    price: 210000,
  },
];

// Menghitung lebar card produk secara dinamis
const screenWidth = Dimensions.get("window").width;
const cardMargin = 15;
const screenPadding = 20;
const cardWidth = (screenWidth - screenPadding * 2 - cardMargin) / 2;

const HomeScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("Terpopuler");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // State untuk mode pencarian
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchFilteredProducts, setSearchFilteredProducts] =
    useState(products);

  // Filter produk berdasarkan tab yang aktif
  const filteredProducts =
    activeTab === "Terpopuler"
      ? products.filter((p) => !p.isNew)
      : products.filter((p) => p.isNew);

  // Efek untuk memfilter produk saat mode pencarian aktif
  useEffect(() => {
    if (isSearching) {
      let results = products;
      if (activeCategory !== "All") {
        results = results.filter((p) => p.category === activeCategory);
      }
      if (searchQuery) {
        results = results.filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      setSearchFilteredProducts(results);
    }
  }, [searchQuery, activeCategory, isSearching]);

  return (
    <SafeAreaView style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Bagian Atas (Header + Search) */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Aroma hari ini"
            style={styles.searchInput}
            placeholderTextColor="#57404C"
            value={searchQuery}
            onFocus={() => setIsSearching(true)} // Aktifkan mode pencarian saat fokus
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          <TouchableOpacity
            onPress={() => {
              setIsSearching(false);
              setSearchQuery("");
            }} // Tombol untuk keluar dari mode pencarian
          >
            <Feather
              name={isSearching ? "x" : "search"}
              size={20}
              color="#333"
            />
          </TouchableOpacity>
        </View>

        {/* Bagian Tengah (Hero Promo + Product Section) */}
        <View style={styles.content}>
          {isSearching ? (
            <SearchContent
              navigation={navigation}
              categories={categoryFilters}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              products={searchFilteredProducts}
            />
          ) : (
            <NormalContent
              navigation={navigation}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              products={filteredProducts}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Komponen untuk menampilkan konten saat mode normal
const NormalContent = ({ navigation, activeTab, setActiveTab, products }) => (
  <>
    {/* 1. Card Promo Aroma */}
    <View style={styles.promoCard}>
      <Image
        source={require("../../assets/images/candle1.png")}
        style={styles.promoImage}
      />
      <View style={styles.promoTextContainer}>
        <View style={styles.promoBadge}>
          <Text style={styles.promoBadgeText}>The best aroma today</Text>
        </View>
        <Text style={styles.promoDescription}>
          A deep, woody scent with a hint of sweet vanilla. Perfect for a cozy
          evening.
        </Text>
        <TouchableOpacity
          style={styles.promoButton}
          onPress={() =>
            navigation.navigate("ProductDetail", { productId: "1" })
          }
        >
          <Text style={styles.promoButtonText}>Detail</Text>
        </TouchableOpacity>
      </View>
    </View>

    {/* 2. Banner Welcome */}
    <View style={styles.welcomeBanner}>
      <Text style={styles.welcomeTitle}>Selamat datang di</Text>
      <Text style={styles.welcomeBrand}>Auraluna</Text>
      <Text style={styles.welcomeSubtitle}>di momen penuh ketenangan.</Text>
    </View>

    {/* 3. Tab Filter Produk */}
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === "Terpopuler" ? styles.tabActive : styles.tabInactive,
        ]}
        onPress={() => setActiveTab("Terpopuler")}
      >
        <Text style={styles.tabText}>Terpopuler</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === "Baru" ? styles.tabActive : styles.tabInactive,
        ]}
        onPress={() => setActiveTab("Baru")}
      >
        <Text style={styles.tabText}>Baru</Text>
      </TouchableOpacity>
    </View>

    {/* 4. Grid Produk */}
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <ProductCard item={item} navigation={navigation} />
      )}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      scrollEnabled={false} // Menonaktifkan scroll FlatList
    />
  </>
);

// Komponen untuk menampilkan konten saat mode pencarian
const SearchContent = ({
  navigation,
  categories,
  activeCategory,
  setActiveCategory,
  products,
}) => (
  <>
    {/* Filter Kategori (Pills) */}
    <View style={styles.filterContainer}>
      {categories.map((filter) => (
        <TouchableOpacity
          key={filter}
          style={[
            styles.pillButton,
            activeCategory === filter ? styles.pillActive : styles.pillInactive,
          ]}
          onPress={() => setActiveCategory(filter)}
        >
          <Text style={styles.pillText}>{filter}</Text>
        </TouchableOpacity>
      ))}
    </View>

    {/* Grid Produk Hasil Pencarian */}
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <ProductCard item={item} navigation={navigation} />
      )}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      scrollEnabled={false}
    />
  </>
);

// Komponen Kartu Produk (diekstrak untuk reusability)
const ProductCard = ({ item, navigation }) => (
  <TouchableOpacity
    style={styles.productCard}
    onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
  >
    <Image source={item.image} style={styles.productImage} />
    <View style={styles.productInfo}>
      <View style={styles.productText}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        {/* Tampilkan harga dengan format yang aman */}
        <Text style={styles.productPrice}>Rp {(item.price || 0).toLocaleString("id-ID")}</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("Cart", { newProduct: item })}
      >
        <Feather name="plus" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#F9F2E4" },
  container: { flex: 1 },
  scrollContent: {
    paddingBottom: 100, // Memberi ruang untuk tab navigasi absolut
  },
  content: { paddingHorizontal: 20 },

  // Search Bar
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8E1F1",
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginVertical: 15,
  },
  searchInput: { flex: 1, marginHorizontal: 10, fontSize: 15 },

  // Promo Card
  promoCard: {
    flexDirection: "row",
    backgroundColor: "#57404C",
    borderRadius: 18,
    padding: 20,
    marginBottom: 30,
  },
  promoImage: {
    width: 100,
    height: 120,
    borderRadius: 12,
  },
  promoTextContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },
  promoBadge: {
    backgroundColor: "#DCDCDC",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    alignSelf: "flex-start",
  },
  promoBadgeText: { fontSize: 12, fontWeight: "500", color: "#000" },
  promoDescription: { color: "#FFF", fontSize: 14, lineHeight: 20 },
  promoButton: {
    backgroundColor: "#DCDCDC",
    borderRadius: 20,
    paddingVertical: 8,
    width: 80,
    alignItems: "center",
  },
  promoButtonText: { fontSize: 13, fontWeight: "bold", color: "#000" },

  // Welcome Banner
  welcomeBanner: { alignItems: "center", marginBottom: 20 },
  welcomeTitle: { fontSize: 22, fontWeight: "600" },
  welcomeBrand: { fontSize: 28, fontFamily: "serif", fontStyle: "italic" }, // Menggunakan font serif bawaan
  welcomeSubtitle: { fontSize: 15, color: "#666" },

  // Tabs
  tabContainer: { flexDirection: "row", marginBottom: 20 },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
    marginHorizontal: 5,
  },
  tabActive: { backgroundColor: "#F6CFA8" },
  tabInactive: { backgroundColor: "#DADADA" },
  tabText: { fontSize: 14, fontWeight: "500", color: "#000" },

  // Product Grid
  row: { flex: 1, justifyContent: "space-between" },
  productCard: {
    width: cardWidth,
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  productImage: {
    width: "100%",
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f0f0f0", // Placeholder color
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    width: '100%',
  },
  productText: {
    flex: 1,
    paddingRight: 8,
  },
  productName: { fontSize: 14, fontWeight: '500', marginBottom: 4 },
  productPrice: { fontSize: 13, fontWeight: 'bold', color: '#57404C' },
  addButton: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    padding: 8,
  },

  // Styles untuk Mode Pencarian
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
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
});

export default HomeScreen;
