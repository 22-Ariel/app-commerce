import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCheckout, availableShippings } from "./CheckoutContext";

const ShippingScreen = ({ route, navigation }) => {
  const { shipping, setShipping } = useCheckout();
  const [selectedId, setSelectedId] = useState(shipping?.id);

  const handleConfirm = () => {
    const newShipping = availableShippings.find((s) => s.id === selectedId);
    if (newShipping) {
      setShipping(newShipping);
    }
    navigation.goBack();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.shippingCard,
        selectedId === item.id && styles.selectedCard,
      ]}
      onPress={() => setSelectedId(item.id)}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardTextContainer}>
          <Text style={styles.shippingName}>{item.name}</Text>
          <Text style={styles.shippingDetail}>Estimasi: {item.eta}</Text>
        </View>
        <Text style={styles.shippingCost}>
          Rp {(item.cost || 0).toLocaleString("id-ID")}
        </Text>
        {selectedId === item.id && (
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
        <Text style={styles.headerTitle}>Pilih Pengiriman</Text>
      </View>

      <FlatList
        data={availableShippings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Pilih Pengiriman Ini</Text>
        </TouchableOpacity>
      </View>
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
  },
  backButton: { position: "absolute", left: 20 },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  listContent: { padding: 20, paddingBottom: 120 },
  shippingCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: { borderColor: "#57404C", backgroundColor: "#F8F6F2" },
  cardContent: { flexDirection: "row", alignItems: "center" },
  cardTextContainer: { flex: 1 },
  shippingName: { fontSize: 16, fontWeight: "bold" },
  shippingDetail: { fontSize: 14, color: "#666", marginTop: 4 },
  shippingCost: { fontSize: 15, fontWeight: "bold", marginRight: 16 },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 30,
    backgroundColor: "#F7EEDF",
  },
  confirmButton: {
    backgroundColor: "#57404C",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
  },
  confirmButtonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});

export default ShippingScreen;
