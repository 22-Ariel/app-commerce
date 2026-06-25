import React from "react";
import {
  View,
  Alert,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from "react-native"; // Hapus SafeAreaView dari sini
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { products as allProducts } from "./HomeScreen"; // Impor data produk dari HomeScreen
// Data dummy untuk aroma notes
const smellNotes = [
  {
    id: "1",
    name: "Rich Coffee",
    image: require("../../assets/images/coffee.png"), // Ganti dengan path gambar yang sesuai
  },
  {
    id: "2",
    name: "Warm Brioche",
    image: require("../../assets/images/brioche.png"), // Ganti dengan path gambar yang sesuai
  },
  {
    id: "3",
    name: "Vanilla Crème",
    image: require("../../assets/images/candle9.png"), // Ganti dengan path gambar yang sesuai
  },
  {
    id: "4",
    name: "Sweetness",
    image: require("../../assets/images/sweet.png"), // Ganti dengan path gambar yang sesuai
  },
];

// Data dummy untuk ulasan produk
const reviews = [
  {
    id: "1",
    rating: 5,
    name: "Amanda S.",
    date: "2 minggu lalu",
    text: "Aromanya benar-benar seperti di kafe paris! Sangat menenangkan dan membuat ruangan terasa hangat. Pengirimannya juga cepat.",
  },
  {
    id: "2",
    rating: 4,
    name: "Budi P.",
    date: "3 minggu lalu",
    text: "Wangi kopinya kuat, tapi vanillanya kurang terasa. Overall tetap suka karena tahan lama. Packaging aman.",
  },
];

// Komponen untuk menampilkan bintang rating
const StarRating = ({ rating }) => (
  <View style={styles.starContainer}>
    {[...Array(5)].map((_, index) => (
      <Feather
        key={index}
        name="star"
        size={16}
        color={index < rating ? "#FFC107" : "#E0E0E0"}
      />
    ))}
  </View>
);

const ProductDetailScreen = ({ route, navigation }) => {
  // Ambil productId dari parameter navigasi
  const { productId } = route.params;

  // Cari produk yang sesuai berdasarkan productId
  const product = allProducts.find((p) => p.id === productId);

  // Jika produk tidak ditemukan, tampilkan pesan atau kembali
  if (!product) {
    return (
      <SafeAreaView style={styles.wrapper}>
        <Text>Produk tidak ditemukan!</Text>
      </SafeAreaView>
    );
  }
  // Fungsi render untuk setiap item di FlatList aroma
  const renderSmellNote = ({ item }) => (
    <View style={styles.smellCard}>
      <Image source={item.image} style={styles.smellImage} />
      <Text style={styles.smellName}>{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView
      style={styles.wrapper}
      edges={["bottom", "left", "right", "top"]}
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Feather name="arrow-left" size={26} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
              <Feather name="shopping-cart" size={26} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. Konten Putih di Bawah */}
        <View style={styles.contentSection}>
          {/* Section Title: SMELL */}
          <View style={styles.smellTitleContainer}>
            <Text style={styles.smellTitle}>SMELL</Text>
            <View style={styles.accentLine} />
          </View>

          {/* Aroma Notes List (Horizontal Scroll) */}
          <FlatList
            data={smellNotes}
            renderItem={renderSmellNote}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.smellListContainer}
          />

          {/* Informasi Harga & Deskripsi */}
          <View style={styles.infoContainer}>
            <Text style={styles.productTitle}>{product.name}</Text>
            {/* Format harga dari number ke string lokal */}
            <Text style={styles.price}>
              Rp {(product?.price || 0).toLocaleString("id-ID")}
            </Text>
            <Text style={styles.description}>
              Aroma {product.name} yang menenangkan, cocok untuk menemani hari
              Anda.
            </Text>
          </View>

          {/* Penilaian & Ulasan Produk */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>Penilaian Produk & Ulasan</Text>
            <View style={styles.overallRatingContainer}>
              <Feather name="star" size={22} color="#FFC107" />
              <Text style={styles.overallRatingValue}>4.8</Text>
              <Text style={styles.overallRatingCount}>(210 Ulasan)</Text>
            </View>

            {reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <StarRating rating={review.rating} />
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{review.name}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}

            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllButtonText}>Lihat Semua Ulasan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Gambar Produk (Absolute Position) */}
        <View style={styles.productImageContainer}>
          <Image source={product.image} style={styles.productImage} />
        </View>
      </ScrollView>

      {/* Tombol Aksi (Add to Cart & Buy Now) */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={() => navigation.navigate("Cart", { newProduct: product })}
        >
          <Feather name="plus" size={24} color="#57404C" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buyNowButton}
          onPress={() => {
            // Buat item dan total untuk checkout
            const itemForCheckout = { ...product, quantity: 1 };
            navigation.navigate("Checkout", {
              items: [itemForCheckout],
              total: itemForCheckout.price,
            });
          }}
        >
          <Text style={styles.buyNowButtonText}>Beli Sekarang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#FFF", // Background putih untuk area bawah
  },
  // Hero Section (Bagian Atas)
  heroSection: {
    backgroundColor: "#540863", // Coklat beige
    height: 280, // Tinggi area hero
    paddingHorizontal: 24,
    paddingTop: 50, // Disesuaikan dengan status bar
  },
  headerIcons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  // Gambar Produk Utama
  productImageContainer: {
    position: "absolute",
    top: 100, // Posisi vertikal gambar
    left: 0,
    right: 0,
    alignItems: "center",
    // Shadow untuk iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  productImage: {
    width: 220,
    height: 220,
    resizeMode: "contain",
    // Elevation untuk Android
    elevation: 10,
  },
  // Konten Putih
  contentSection: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 60, // Memberi ruang untuk overlap gambar
    marginTop: -30, // Menarik section ini ke atas agar overlap
    paddingHorizontal: 24,
  },
  // Judul "SMELL"
  smellTitleContainer: {
    marginBottom: 20,
  },
  smellTitle: {
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 1.5,
    color: "#000",
    marginBottom: 6,
  },
  accentLine: {
    width: 40,
    height: 3,
    backgroundColor: "#C7D5C3", // Hijau pastel
  },
  // List Aroma
  smellListContainer: {
    paddingBottom: 20,
  },
  smellCard: {
    alignItems: "center",
    marginRight: 16,
    width: 90,
  },
  smellImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#f0f0f0", // Placeholder
    marginBottom: 8,
  },
  smellName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
  },
  // Info Harga & Deskripsi
  infoContainer: {
    marginTop: 10,
    paddingBottom: 20, // Mengurangi padding di sini
  },
  productTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
    lineHeight: 32,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: "rgba(0, 0, 0, 0.75)",
    lineHeight: 22,
  },
  // Review Section
  reviewSection: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 16,
  },
  overallRatingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  overallRatingValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },
  overallRatingCount: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
  },
  reviewCard: {
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingVertical: 16,
  },
  starContainer: {
    flexDirection: "row",
    marginBottom: 8,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  reviewDate: {
    fontSize: 13,
    color: "#888",
  },
  reviewText: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
  seeAllButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
    marginBottom: 180, // Menambah margin bawah agar semua konten bisa digulir
  },
  seeAllButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  // Bottom Action Buttons
  bottomActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    bottom: 85, // Posisi dasar di atas tab navigator
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 24, // Menambah padding bawah agar tidak terpotong safe area
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  addToCartButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F0EAD6", // Warna cream lembut
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  buyNowButton: {
    flex: 1,
    marginLeft: 16,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#57404C", // Warna gelap sesuai tema
    justifyContent: "center",
    alignItems: "center",
  },
  buyNowButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },
});

export default ProductDetailScreen;
