import React, { useEffect } from "react";
import {
  View,
  Image,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCheckout } from "./CheckoutContext"; // Import useCheckout
import { useOrders } from "./OrderContext"; // Import useOrders

// Komponen untuk setiap section
const InfoSection = ({ icon, title, children, actionText, onActionPress }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Feather name={icon} size={20} color="#57404C" />
      <Text style={styles.sectionTitle}>{title}</Text>
      {actionText && (
        <TouchableOpacity onPress={onActionPress}>
          <Text style={styles.actionText}>{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
    <View style={styles.sectionContent}>{children}</View>
  </View>
);

const CheckoutScreen = ({ route, navigation }) => {
  // Ambil semua state dan fungsi dari CheckoutContext
  const {
    items,
    total,
    address,
    shipping,
    payment,
    grandTotal,
    startCheckout,
    clearCheckout,
  } = useCheckout();
  const { addOrder } = useOrders();

  // Efek untuk menginisialisasi checkout saat halaman dimuat dari CartScreen
  useEffect(() => {
    if (route.params?.items && route.params?.total) {
      startCheckout(route.params.items, route.params.total);
    }
  }, [route.params?.items, route.params?.total]);

  const handlePlaceOrder = () => {
    if (!address) {
      Alert.alert("Alamat Belum Dipilih", "Silakan pilih alamat pengiriman.");
      return;
    }

    // Tentukan status pesanan berdasarkan metode pembayaran
    const orderStatus =
      payment.name === "Bayar di Tempat (COD)" ? "Diproses" : "Belum Bayar";

    // 2. Buat objek pesanan baru dari data yang ada
    const newOrder = {
      id: "ORD" + new Date().getTime(), // ID unik untuk pesanan
      items: items, // <-- Simpan seluruh array items
      subtotal: total, // <-- Simpan subtotal produk
      address: address, // Diubah dari shippingAddress menjadi address
      grandTotal: grandTotal,
      orderDate: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: orderStatus, // Status dinamis berdasarkan pembayaran
      shipping: {
        name: shipping.name, // Diubah dari courier menjadi name
        cost: shipping.cost, // <-- Tambahkan ini
        trackingNumber: null,
        eta: shipping.eta,
      },
    };

    // 3. Simpan pesanan ke state global
    addOrder(newOrder);
    // 4. Navigasi ke halaman sukses dan kirim data pesanan
    // Kosongkan state checkout setelah pesanan berhasil
    clearCheckout();
    navigation.navigate("OrderSuccess", { order: newOrder });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Alamat Pengiriman */}
        <InfoSection
          icon="map-pin"
          title="Alamat Pengiriman"
          actionText="Ubah"
          onActionPress={() =>
            navigation.navigate("Addresses", {
              currentAddressId: address?.id,
              fromCheckout: true, // Tambahkan penanda ini
            })
          }
        >
          <Text style={styles.addressName}>
            {address?.recipientName || "Alamat belum dipilih"}
          </Text>
          <Text style={styles.addressDetail}>
            {address?.fullAddress ||
              "Silakan pilih atau tambah alamat pengiriman."}
          </Text>
        </InfoSection>

        {/* Metode Pengiriman */}
        <InfoSection
          icon="truck"
          title="Metode Pengiriman"
          actionText="Ubah"
          onActionPress={() =>
            navigation.navigate("Shipping", {
              currentShippingId: shipping?.id,
            })
          }
        >
          <Text style={styles.shippingName}>{shipping?.name}</Text>
          <Text style={styles.shippingDetail}>Estimasi: {shipping?.eta}</Text>
          <Text style={styles.shippingDetail}>
            Biaya: Rp {(shipping?.cost || 0).toLocaleString("id-ID")}
          </Text>
        </InfoSection>

        {/* Metode Pembayaran */}
        <InfoSection
          icon="credit-card"
          title="Metode Pembayaran"
          actionText="Pilih"
          onActionPress={() =>
            navigation.navigate("Payments", {
              currentPaymentId: payment?.id,
              fromCheckout: true, // Tambahkan penanda ini
            })
          }
        >
          <Text style={styles.paymentMethod}>{payment?.name}</Text>
        </InfoSection>

        {/* Ringkasan Pesanan */}
        <InfoSection icon="shopping-bag" title="Ringkasan Pesanan">
          {items.map((item) => (
            // Card untuk setiap produk
            <View key={item.id} style={styles.productItemContainer}>
              <Image source={item.image} style={styles.productImage} />
              <View style={styles.productDetails}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productQuantity}>
                  Jumlah: {item.quantity}
                </Text>
              </View>
              <Text style={styles.productPrice}>
                Rp {(item?.price || 0).toLocaleString("id-ID")}
              </Text>
            </View>
          ))}
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>
              Rp {(total || 0).toLocaleString("id-ID")}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ongkos Kirim</Text>
            <Text style={styles.summaryValue}>
              Rp {(shipping?.cost || 0).toLocaleString("id-ID")}
            </Text>
          </View>
        </InfoSection>
      </ScrollView>

      {/* Total & Tombol Bayar */}
      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Pembayaran</Text>
          <Text style={styles.totalValue}>
            Rp {(grandTotal || 0).toLocaleString("id-ID")}
          </Text>
        </View>
        <TouchableOpacity style={styles.payButton} onPress={handlePlaceOrder}>
          <Text style={styles.payButtonText}>Bayar Sekarang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EEDF" },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 200 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 24,
    backgroundColor: "#EDE5D7",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: { position: "absolute", left: 24, padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#000" },

  section: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  actionText: { color: "#57404C", fontWeight: "bold" },
  sectionContent: {},
  addressName: { fontSize: 15, fontWeight: "600", marginBottom: 4 },
  addressDetail: { fontSize: 14, color: "#666", lineHeight: 20 },
  paymentMethod: { fontSize: 15, color: "#333" },
  shippingName: { fontSize: 15, fontWeight: "600", marginBottom: 4 },
  shippingDetail: { fontSize: 14, color: "#666", lineHeight: 20 },

  productItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
  productQuantity: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "bold",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: { color: "#555" },
  summaryValue: { fontWeight: "bold" },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30, // Padding untuk safe area bawah
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  totalContainer: { flex: 1 },
  totalLabel: { fontSize: 14, color: "#666" },
  totalValue: { fontSize: 20, fontWeight: "bold", color: "#000" },
  payButton: {
    backgroundColor: "#57404C",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default CheckoutScreen;
