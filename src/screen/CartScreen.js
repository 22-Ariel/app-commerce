import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Data dummy untuk item di keranjang
// Harga sekarang disimpan sebagai angka (number)
const initialCartItems = [
  {
    id: "1",
    name: "Sandalwood & Vanilla",
    price: 185000,
    image: require("../../assets/images/candle1.png"), // Pastikan path ini benar
    quantity: 1,
    checked: false,
  },
  {
    id: "2",
    name: "Lavender Fields",
    price: 170000,
    image: require("../../assets/images/candle2.png"), // Pastikan path ini benar
    quantity: 2,
    checked: true,
  },
  {
    id: "3",
    name: "Ocean Breeze",
    price: 190000,
    image: require("../../assets/images/candle3.png"), // Pastikan path ini benar
    quantity: 1,
    checked: false,
  },
];

const CartScreen = ({ navigation, route }) => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [totalPrice, setTotalPrice] = useState(0);

  // Efek untuk menghitung total harga setiap kali item berubah
  React.useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => {
      return item.checked ? sum + item.price * item.quantity : sum;
    }, 0);
    setTotalPrice(newTotal);
  }, [cartItems]);

  // Efek untuk menambahkan produk baru dari HomeScreen
  React.useEffect(() => {
    console.log(
      "CartScreen useEffect triggered. newProduct:",
      route.params?.newProduct?.name
    );
    if (route.params?.newProduct) {
      const productToAdd = {
        ...route.params.newProduct,
        quantity: 1,
        checked: true,
      };
      setCartItems((prevItems) => {
        const existingItemIndex = prevItems.findIndex(
          (item) => item.id === productToAdd.id
        );

        if (existingItemIndex > -1) {
          // Jika produk sudah ada, tambah kuantitasnya
          const updatedItems = [...prevItems];
          updatedItems[existingItemIndex].quantity += 1;
          return updatedItems;
        } else {
          // Jika produk baru, tambahkan ke daftar
          return [productToAdd, ...prevItems];
        }
      });
      // Hapus parameter agar tidak ditambahkan lagi saat layar dire-render
      navigation.setParams({ newProduct: undefined });
    }
  }, [route.params?.newProduct, navigation]);

  // Fungsi untuk mengubah kuantitas
  const handleQuantityChange = (id, amount) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  // Fungsi untuk menghapus item
  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Fungsi untuk toggle checkbox
  const toggleCheckbox = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleCheckout = () => {
    const itemsToCheckout = cartItems.filter((item) => item.checked);
    if (itemsToCheckout.length === 0) {
      Alert.alert(
        "Keranjang Kosong",
        "Pilih setidaknya satu item untuk melanjutkan ke checkout."
      );
      return;
    }
    // Navigasi ke halaman Checkout dengan membawa data
    navigation.navigate("Checkout", { items: itemsToCheckout, total: totalPrice });
  };

  // Komponen untuk setiap item di FlatList
  const renderItem = ({ item }) => (
    console.log(
      "Rendering cart item:",
      item.id,
      item.name,
      "Quantity:",
      item.quantity
    ), // Debugging log
    (
      <View style={styles.productCard}>
        <TouchableOpacity
          onPress={() => toggleCheckbox(item.id)}
          style={styles.checkboxContainer}
        >
          <View style={styles.checkbox}>
            {item.checked && <View style={styles.checkboxChecked} />}
          </View>
        </TouchableOpacity>

        <Image source={item.image} style={styles.productImage} />

        <View style={styles.productDetails}>
          <View style={styles.topRow}>
            <Text style={styles.productName} numberOfLines={2}>
              {item.name}
            </Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleRemoveItem(item.id)}
            >
              <Feather name="trash-2" size={20} color="#707070" />
            </TouchableOpacity>
          </View>
          <View style={styles.bottomRow}>
            <Text style={styles.productPrice}>
              Rp {(item.price || 0).toLocaleString("id-ID")}
            </Text>
            <View style={styles.stepper}>
              <TouchableOpacity
                onPress={() => handleQuantityChange(item.id, -1)}
              >
                <Feather name="minus" size={16} color="#333" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{item.quantity}</Text>
              <TouchableOpacity
                onPress={() => handleQuantityChange(item.id, 1)}
              >
                <Feather name="plus" size={16} color="#333" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    )
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* 1. Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Keranjang Belanja</Text>
      </View>

      {/* 2. List Produk */}
      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* 3. Tombol Checkout */}
      <View style={styles.checkoutContainer}>
        <View style={styles.totalPriceContainer}>
          <Text style={styles.totalPriceLabel}>Total Harga</Text>
          <Text style={styles.totalPriceValue}>
            Rp {(totalPrice || 0).toLocaleString("id-ID")}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutButtonText}>Checkout</Text>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3E8D9", // Cream muda
  },
  // Header
  header: {
    backgroundColor: "#EDE5D7",
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  // List
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 200, // Ditambah agar tidak tertutup tombol checkout & nav
  },
  // Product Card
  productCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 14,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  checkboxContainer: {
    paddingRight: 12, // Area sentuh lebih besar
    alignSelf: "flex-start", // Sejajarkan checkbox ke atas
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#D0D0D0",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#57404C", // Warna gelap sesuai tema
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    resizeMode: "cover",
    marginRight: 14,
  },
  productDetails: {
    flex: 1,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  productName: {
    flex: 1, // Agar teks bisa wrap jika panjang
    fontSize: 15,
    fontWeight: "500",
    color: "#000",
    marginRight: 8, // Jarak ke tombol hapus
  },
  deleteButton: {
    padding: 4, // Area sentuh
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
  // Stepper tidak berubah, hanya posisinya yang diatur oleh bottomRow
  stepper: {
    flexDirection: "row",
    backgroundColor: "#EDEDED",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 6,
    width: 90,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  // Checkout Section
  checkoutContainer: {
    position: "absolute",
    bottom: 80, // Mengangkat container checkout di atas tab navigator
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16, // Padding internal yang normal
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  totalPriceContainer: {
    flex: 1,
  },
  totalPriceLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  totalPriceValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  checkoutButton: {
    backgroundColor: "#57404C",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  checkoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
});

export default CartScreen;
