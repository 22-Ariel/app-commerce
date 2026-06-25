import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons"; // Tetap dipertahankan untuk ikon centang
import { useCheckout, availablePayments } from "./CheckoutContext";

const PaymentScreen = ({ route, navigation }) => {
  // Memberikan nilai default {} jika route.params tidak ada
  const { fromCheckout } = route.params || {};
  const { payment, setPayment } = useCheckout();
  const [selectedId, setSelectedId] = useState(payment?.id);

  const handleConfirm = () => {
    if (!fromCheckout) {
      navigation.goBack();
      return;
    }
    const newPayment = availablePayments.find((p) => p.id === selectedId);
    if (newPayment) {
      setPayment(newPayment);
    }
    navigation.goBack();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.paymentCard,
        fromCheckout && selectedId === item.id && styles.selectedCard,
      ]}
      onPress={() => fromCheckout && setSelectedId(item.id)}
      disabled={!fromCheckout}
    >
      <View style={styles.cardContent}>
        <Feather
          name={item.icon || "credit-card"}
          size={24}
          color="#57404C"
          style={styles.paymentIcon}
        />
        <View style={styles.cardTextContainer}>
          <Text style={styles.paymentName}>{item.name}</Text>
          {item.isDefault && !fromCheckout && (
            <Text style={styles.defaultBadge}>Utama</Text>
          )}
        </View>
        {/* Ikon centang untuk item yang dipilih saat checkout */}
        {fromCheckout && selectedId === item.id && (
          <Feather name="check-circle" size={24} color="#57404C" />
        )}
      </View>
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>
          {fromCheckout ? "Pilih Pembayaran" : "Metode Pembayaran"}
        </Text>
      </View>

      <FlatList
        data={availablePayments}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Hanya tampilkan footer jika datang dari halaman checkout */}
      {fromCheckout && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={handleConfirm}
          >
            <Text style={styles.confirmButtonText}>Pilih Metode Ini</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EEDF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#EDE5D7",
    borderBottomWidth: 1,
    borderBottomColor: "#DCDCDC",
  },
  backButton: { position: "absolute", left: 20 },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  listContent: { padding: 20, paddingBottom: 120 },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 12,
    marginTop: 16,
  },
  paymentCard: {
    backgroundColor: "#FFF",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  paymentIcon: {
    width: 40,
    marginRight: 16,
  },
  cardTextContainer: {
    flex: 1,
    // marginLeft: 16, // Dihapus agar lebih fleksibel
    flexDirection: "row",
    alignItems: "center",
  },
  selectedCard: {
    borderColor: "#57404C",
    backgroundColor: "#F8F6F2",
  },
  paymentName: {
    fontSize: 16,
    fontWeight: "600",
  },
  defaultBadge: {
    backgroundColor: "#E8F5E9",
    color: "#4CAF50",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 10,
  },
  setDefaultButton: {
    marginTop: 16,
    paddingTop: 12,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.1)",
  },
  setDefaultButtonText: {
    color: "#57404C",
    fontWeight: "bold",
    fontSize: 14,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 30, // Padding untuk safe area bawah
    backgroundColor: "#F7EEDF", // Warna background utama
  },
  confirmButton: {
    backgroundColor: "#57404C",
    paddingVertical: 15,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  confirmButtonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});

export default PaymentScreen;
