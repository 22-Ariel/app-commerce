import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useOrders } from "./OrderContext";
import { useCheckout } from "./CheckoutContext";

const statusStyles = {
  "Belum Bayar": { color: "#FFA726", backgroundColor: "#FFF3E0" },
  Diproses: { color: "#42A5F5", backgroundColor: "#E3F2FD" },
  Dikirim: { color: "#66BB6A", backgroundColor: "#E8F5E9" },
  Selesai: { color: "#546E7A", backgroundColor: "#ECEFF1" },
  Dibatalkan: { color: "#EF5350", backgroundColor: "#FFEBEE" },
};

const PesananSayaScreen = ({ navigation }) => {
  const { orders } = useOrders();
  const { startCheckout } = useCheckout();

  const handlePayNow = (order) => {
    // Isi kembali CheckoutContext dengan data dari pesanan yang dipilih
    startCheckout(order.items, order.subtotal);
    // Navigasi ke halaman checkout
    navigation.navigate("Checkout");
  };

  const renderOrderItem = ({ item }) => {
    const statusStyle = statusStyles[item.status] || statusStyles["Selesai"];
    const firstProduct = item.items[0];

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("OrderDetail", { order: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.orderId}>#{item.id}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusStyle.backgroundColor },
            ]}
          >
            <Text style={[styles.statusText, { color: statusStyle.color }]}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <Image source={firstProduct.image} style={styles.productImage} />
          <View style={styles.productInfo}>
            <Text style={styles.productName} numberOfLines={1}>
              {firstProduct.name}
            </Text>
            {item.items.length > 1 && (
              <Text style={styles.moreItemsText}>
                +{item.items.length - 1} produk lainnya
              </Text>
            )}
            <Text style={styles.totalPrice}>
              Rp {(item.grandTotal || 0).toLocaleString("id-ID")}
            </Text>
          </View>
        </View>

        {item.status === "Belum Bayar" && (
          <View style={styles.cardFooter}>
            <TouchableOpacity
              style={styles.payButton}
              onPress={() => handlePayNow(item)}
            >
              <Text style={styles.payButtonText}>Bayar Sekarang</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pesanan Saya</Text>
      </View>
      <FlatList
        data={orders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="shopping-bag" size={60} color="#D4BCA4" />
            <Text style={styles.emptyText}>Anda belum memiliki pesanan.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7EEDF", // Krem muda
  },
  header: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#EDE5D7",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  listContainer: { padding: 16, flexGrow: 1 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  orderId: { fontWeight: "bold", color: "#555" },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  statusText: { fontSize: 12, fontWeight: "bold" },
  cardBody: { flexDirection: "row", padding: 16 },
  productImage: { width: 70, height: 70, borderRadius: 8, marginRight: 12 },
  productInfo: { flex: 1, justifyContent: "center" },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  moreItemsText: { fontSize: 13, color: "#888", marginBottom: 8 },
  totalPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000",
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    padding: 16,
    alignItems: "flex-end",
  },
  payButton: {
    backgroundColor: "#57404C",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  payButtonText: { color: "#FFF", fontWeight: "bold" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: "#A99985",
    textAlign: "center",
  },
});

export default PesananSayaScreen;
