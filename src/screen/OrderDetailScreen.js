import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

// Objek styling status yang sama dari PesananSayaScreen
const statusStyles = {
  "Belum Bayar": { color: "#FFA726", backgroundColor: "#FFF3E0" },
  Diproses: { color: "#42A5F5", backgroundColor: "#E3F2FD" },
  Dikirim: { color: "#66BB6A", backgroundColor: "#E8F5E9" },
  Selesai: { color: "#546E7A", backgroundColor: "#ECEFF1" },
  Dibatalkan: { color: "#EF5350", backgroundColor: "#FFEBEE" },
};

const OrderDetailScreen = ({ route, navigation }) => {
  const { order } = route.params;
  const statusStyle = statusStyles[order.status];

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Detail pesanan tidak ditemukan.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Pesanan</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Status dan Tanggal */}
        <View style={styles.section}>
          <View style={styles.statusHeader}>
            <Text style={styles.sectionTitle}>Status Pesanan</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: statusStyle.backgroundColor },
              ]}
            >
              <Text style={[styles.statusText, { color: statusStyle.color }]}>
                {order.status}
              </Text>
            </View>
          </View>
          <Text style={styles.infoText}>
            Tanggal Pesanan: {order.orderDate}
          </Text>
        </View>

        <View style={styles.divider} />

        {/* Detail Produk */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Produk Dipesan</Text>
          {order.items.map((item, index) => (
            <View key={index} style={styles.productItemContainer}>
              <Image source={item.image} style={styles.productImage} />
              <View style={styles.productDetails}>
                <Text style={styles.productName}>{item.name}</Text>
                {item.variant && (
                  <Text style={styles.infoText}>Varian: {item.variant}</Text>
                )}
                <Text style={styles.infoText}>Jumlah: {item.quantity}x</Text>
              </View>
              <Text style={styles.productPrice}>
                Rp {(item.price * item.quantity).toLocaleString("id-ID")}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        {/* Detail Pengiriman */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Info Pengiriman</Text>
          {order.shipping ? (
            <>
              <Text style={styles.infoText}>
                Kurir: {order.shipping.name || "Tidak tersedia"}
              </Text>
              {order.shipping.trackingNumber && (
                <Text style={styles.infoText}>
                  No. Resi: {order.shipping.trackingNumber}
                </Text>
              )}
            </>
          ) : (
            <Text style={styles.infoText}>Informasi kurir tidak tersedia.</Text>
          )}
          {order.address ? (
            <Text style={styles.infoText}>
              Alamat: {order.address.fullAddress || "Tidak tersedia"}
            </Text>
          ) : (
            <Text style={styles.infoText}>
              Informasi alamat tidak tersedia.
            </Text>
          )}
        </View>

        <View style={styles.divider} />

        {/* Rincian Pembayaran */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>
          <View style={styles.paymentRow}>
            <Text style={styles.infoText}>Subtotal</Text>
            <Text style={styles.infoText}>
              Rp {(order.subtotal || 0).toLocaleString("id-ID")}
            </Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.infoText}>Biaya Pengiriman</Text>
            <Text style={styles.infoText}>
              Rp {(order.shipping?.cost || 0).toLocaleString("id-ID")}
            </Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.totalPriceLabel}>Total Pesanan</Text>
            <Text style={styles.totalPrice}>
              Rp {(order.grandTotal || 0).toLocaleString("id-ID")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EEDF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#EDE5D7",
  },
  backButton: { position: "absolute", left: 20, zIndex: 1 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  scrollContainer: { padding: 16 },
  section: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 12 },
  statusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: "bold" },
  infoText: { fontSize: 14, color: "#555", marginBottom: 4 },
  divider: { height: 1, backgroundColor: "#F0F0F0", marginVertical: 0 },
  productContainer: { flexDirection: "row", alignItems: "center" },
  productImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  productDetails: { flex: 1 },
  productName: { fontSize: 16, fontWeight: "bold", color: "#000" },
  productPrice: { fontSize: 15, fontWeight: "bold" },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  totalPriceLabel: { fontSize: 16, fontWeight: "bold" },
  totalPrice: { fontSize: 18, fontWeight: "bold" },
  productItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
});

export default OrderDetailScreen;
