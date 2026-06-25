import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useAddresses } from "./AddressContext"; // <-- Import useAddresses

// --- Komponen Card Alamat ---
const AddressCard = ({
  address,
  onEdit,
  onDelete,
  onSetDefault,
  isEditingThis,
}) => (
  <View style={styles.card}>
    <View style={styles.cardHeaderRow}>
      <Text style={styles.addressLabel}>{address.label}</Text>
      {address.isDefault && <Text style={styles.defaultBadge}>Utama</Text>}
    </View>
    <Text style={styles.cardTextBold}>{address.recipientName}</Text>
    <Text style={styles.cardText}>{address.phone}</Text>
    <Text style={styles.cardText}>{address.fullAddress}</Text>
    <View style={styles.cardActionContainer}>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => onEdit(address)}
      >
        <Text style={styles.editButtonText}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(address)}
      >
        <Feather name="trash-2" size={18} color="#FFF" />
      </TouchableOpacity>
    </View>
    {!address.isDefault && (
      <TouchableOpacity
        style={styles.setDefaultButton}
        onPress={() => onSetDefault(address.id)}
      >
        <Text style={styles.setDefaultButtonText}>Jadikan Alamat Utama</Text>
      </TouchableOpacity>
    )}
  </View>
);

// --- Komponen Form Alamat ---
const AddressForm = ({ form, setForm, errors, isEditing }) => (
  <View style={styles.card}>
    <TextInput
      style={styles.input}
      placeholder="Nama Penerima"
      value={form.recipientName}
      onChangeText={(text) => setForm({ ...form, recipientName: text })}
    />
    {errors.recipientName && (
      <Text style={styles.errorText}>{errors.recipientName}</Text>
    )}

    <TextInput
      style={styles.input}
      placeholder="Nomor Telepon"
      value={form.phone}
      onChangeText={(text) => setForm({ ...form, phone: text })}
      keyboardType="numeric"
    />
    {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}

    <TextInput
      style={[styles.input, { height: 80, textAlignVertical: "top" }]}
      placeholder="Alamat Lengkap"
      value={form.fullAddress}
      onChangeText={(text) => setForm({ ...form, fullAddress: text })}
      multiline
    />
    {errors.fullAddress && (
      <Text style={styles.errorText}>{errors.fullAddress}</Text>
    )}

    <TextInput
      style={styles.input}
      placeholder="Kode Pos"
      value={form.postalCode}
      onChangeText={(text) => setForm({ ...form, postalCode: text })}
      keyboardType="numeric"
    />
    {errors.postalCode && (
      <Text style={styles.errorText}>{errors.postalCode}</Text>
    )}
  </View>
);

const ChangeAddressScreen = ({ navigation }) => {
  const emptyForm = {
    id: null,
    label: "Alamat Baru",
    recipientName: "",
    phone: "",
    fullAddress: "",
    postalCode: "",
  };

  // Gunakan state dan fungsi dari AddressContext
  const { addresses, addAddress, updateAddress, deleteAddress, setAsDefault } =
    useAddresses();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const scrollViewRef = useRef();

  // Navigasi ke AddAddressScreen untuk menambah atau mengedit
  const handleNavigateToAddEdit = (addressToEdit = null) => {
    navigation.navigate("AddAddress", { addressToEdit });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.recipientName)
      newErrors.recipientName = "Nama penerima tidak boleh kosong.";
    if (!form.phone) newErrors.phone = "Nomor telepon tidak boleh kosong.";
    if (!form.fullAddress)
      newErrors.fullAddress = "Alamat lengkap tidak boleh kosong.";
    if (!form.postalCode) newErrors.postalCode = "Kode pos tidak boleh kosong.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSetDefault = (id) => {
    setAsDefault(id);
  };

  const handleEdit = (address) => {
    handleNavigateToAddEdit(address);
  };

  const handleDelete = (address) => {
    // Jangan hapus alamat utama
    if (address.isDefault) {
      Alert.alert(
        "Tidak Bisa Menghapus",
        "Anda tidak dapat menghapus alamat utama. Jadikan alamat lain sebagai utama terlebih dahulu."
      );
      return;
    }
    Alert.alert(
      "Hapus Alamat",
      "Apakah Anda yakin ingin menghapus alamat ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => deleteAddress(address.id),
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather name="arrow-left" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ganti Alamat</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Daftar Alamat Tersimpan */}
          <Text style={styles.sectionTitle}>Daftar Alamat Tersimpan</Text>
          {addresses.map((addr) => (
            <AddressCard
              key={addr.id}
              address={addr}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onSetDefault={handleSetDefault}
            />
          ))}

          {/* Tombol Tambah Alamat Baru */}
          <TouchableOpacity
            style={styles.addButtonFooter}
            onPress={() => handleNavigateToAddEdit()}
          >
            <Feather name="plus" size={20} color="#57404C" />
            <Text style={styles.addButtonFooterText}>Tambah Alamat Baru</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Footer Action */}
        {/* Footer tidak lagi diperlukan karena form dipindah ke AddAddressScreen */}
        <View style={styles.footer_DEPRECATED}>
          <TouchableOpacity
            style={styles.saveButton_DEPRECATED}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.saveButtonText_DEPRECATED}>Selesai</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // --- Layout & Container ---
  container: {
    flex: 1,
    backgroundColor: "#F6EBDD", // Background utama krem
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Ruang untuk footer
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    margin: 20,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
  },
  footer_DEPRECATED: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 20,
    paddingBottom: 30, // Extra padding for home bar
    backgroundColor: "transparent",
  },
  addButtonFooter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D4BCA4",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 20,
    marginTop: 20,
  },
  addButtonFooterText: {
    color: "#57404C",
    fontSize: 15,
    fontWeight: "bold",
    marginLeft: 8,
  },

  // --- Typography ---
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600", // SemiBold
    color: "#000000",
    marginTop: 20,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12,
    color: "#FF0000",
    marginTop: -10,
    marginBottom: 10,
    marginLeft: 5,
  },

  // --- Card Alamat ---
  card: {
    backgroundColor: "#D9D9D9",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    alignSelf: "flex-start",
    backgroundColor: "#CFCFCF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  defaultBadge: {
    backgroundColor: "#E8F5E9",
    color: "#4CAF50",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 10,
    overflow: "hidden",
  },
  cardTextBold: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
    lineHeight: 20,
  },
  cardActionContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 12,
    gap: 10,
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

  // --- Form Input ---
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
  },

  // --- Buttons ---
  editButton: {
    backgroundColor: "#CFCFCF",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  editButtonText: {
    color: "#000000",
    fontWeight: "bold",
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: "#FF4D4F",
    padding: 10,
    borderRadius: 20,
  },
  saveButton_DEPRECATED: {
    flex: 1,
    backgroundColor: "#F5A623",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText_DEPRECATED: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default ChangeAddressScreen;
