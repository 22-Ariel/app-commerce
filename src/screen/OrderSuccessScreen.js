import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const OrderSuccessScreen = ({ route, navigation }) => {
  // Dapatkan detail pesanan dari parameter navigasi yang dikirim dari CheckoutScreen
  const { order } = route.params;

  const handleViewOrder = () => {
    // Navigasi ke OrderDetailScreen dengan data pesanan yang sama.
    // Menggunakan 'replace' agar pengguna tidak bisa kembali ke halaman sukses ini dari halaman detail.
    navigation.replace("OrderDetail", { order });
  };

  const handleGoHome = () => {
    // Kembali ke layar paling atas dari stack navigasi (biasanya Home).
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Feather name="check" size={60} color="#FFF" />
        </View>
        <Text style={styles.title}>Pesanan Berhasil Dibuat!</Text>
        <Text style={styles.subtitle}>
          Terima kasih telah berbelanja. Pesanan Anda sedang kami proses.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleViewOrder}
        >
          <Text style={styles.primaryButtonText}>Lihat Detail Pesanan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleGoHome}>
          <Text style={styles.secondaryButtonText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7EEDF",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 30,
  },
  iconContainer: {
    backgroundColor: "#4CAF50", // Warna hijau untuk sukses
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: "#57404C",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
    marginBottom: 15,
  },
  primaryButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButtonText: {
    color: "#57404C",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default OrderSuccessScreen;
