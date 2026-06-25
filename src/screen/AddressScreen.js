import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useAddresses } from "./AddressContext";
import { useCheckout } from "./CheckoutContext";

const AddressScreen = ({ route, navigation }) => {
  const { addresses, setAsDefault } = useAddresses();
  const { setAddress } = useCheckout();
  const { fromCheckout } = route.params || {};

  const handleSelectAddress = (address) => {
    // Jika halaman ini dibuka dari proses checkout,
    // panggil `setAddress` dari CheckoutContext.
    setAddress(address);
    Alert.alert("Sukses", "Alamat pengiriman telah diubah.");
    navigation.goBack();
  };

  const renderItem = ({ item }) => (
    <View style={styles.addressCard}>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.recipientName}>{item.recipientName}</Text>
          {item.isDefault && <Text style={styles.defaultBadge}>Utama</Text>}
        </View>
        <Text style={styles.addressText}>{item.fullAddress}</Text>
        <Text style={styles.phoneText}>{item.phone}</Text>
      </View>
      <View style={styles.cardFooter}>
        {fromCheckout ? (
          // Tombol "Pilih" jika dari checkout
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => handleSelectAddress(item)}
          >
            <Text style={styles.selectButtonText}>Pilih Alamat Ini</Text>
          </TouchableOpacity>
        ) : (
          // Opsi "Ubah" dan "Jadikan Utama" jika dari profil
          <>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("AddAddress", { addressToEdit: item })
              }
            >
              <Text style={styles.actionText}>Ubah</Text>
            </TouchableOpacity>
            {!item.isDefault && (
              <>
                <View style={styles.separator} />
                <TouchableOpacity onPress={() => setAsDefault(item.id)}>
                  <Text style={styles.actionText}>Jadikan Utama</Text>
                </TouchableOpacity>
              </>
            )}
          </>
        )}
      </View>
    </View>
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
        <Text style={styles.headerTitle}>Alamat Pengiriman</Text>
      </View>

      <FlatList
        data={addresses}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("AddAddress")}
          >
            <Feather name="plus" size={20} color="#57404C" />
            <Text style={styles.addButtonText}>Tambah Alamat Baru</Text>
          </TouchableOpacity>
        }
      />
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
  listContent: { padding: 20, paddingBottom: 50 },
  addressCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardContent: { padding: 20 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    paddingBottom: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  recipientName: { fontSize: 16, fontWeight: "bold", color: "#333" },
  defaultBadge: {
    backgroundColor: "#E8F5E9",
    color: "#4CAF50",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
  },
  addressText: { fontSize: 14, color: "#666", lineHeight: 20 },
  phoneText: { fontSize: 14, color: "#666", marginTop: 4 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 16,
    backgroundColor: "#F8F6F2",
    borderTopWidth: 1,
    borderTopColor: "#EFEAE2",
  },
  actionText: {
    color: "#57404C",
    fontWeight: "bold",
  },
  separator: {
    width: 1,
    height: 16,
    backgroundColor: "#DCDCDC",
    marginHorizontal: 16,
  },
  addButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D4BCA4",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 20,
    marginTop: 10,
  },
  addButtonText: {
    color: "#57404C",
    fontSize: 15,
    fontWeight: "bold",
    marginLeft: 8,
  },
  selectButton: { flex: 1, alignItems: "center" },
  selectButtonText: {
    color: "#57404C",
    fontSize: 15,
    fontWeight: "bold",
  },
});

export default AddressScreen;
