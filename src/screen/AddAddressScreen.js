import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useAddresses } from "./AddressContext";

const InputField = ({ label, value, onChangeText, placeholder, ...props }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#A9A9A9"
      {...props}
    />
  </View>
);

const AddAddressScreen = ({ route, navigation }) => {
  const { addAddress, updateAddress } = useAddresses();
  const addressToEdit = route.params?.addressToEdit;
  const isEditing = !!addressToEdit;

  const [recipientName, setRecipientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  useEffect(() => {
    if (isEditing) {
      setRecipientName(addressToEdit.recipientName);
      setPhoneNumber(addressToEdit.phone); // Sesuaikan dengan properti di AddressContext
      setFullAddress(addressToEdit.fullAddress);
    }
  }, [isEditing, addressToEdit]);

  const handleSaveAddress = () => {
    if (!recipientName.trim() || !phoneNumber.trim() || !fullAddress.trim()) {
      Alert.alert("Data Tidak Lengkap", "Mohon isi semua kolom yang tersedia.");
      return;
    }
    const addressData = {
      id: isEditing ? addressToEdit.id : `addr_${new Date().getTime()}`,
      recipientName: recipientName.trim(),
      phone: phoneNumber.trim(), // Sesuaikan dengan properti di AddressContext
      fullAddress: fullAddress.trim(),
      isDefault: isEditing ? addressToEdit.isDefault : false,
      // Tambahkan properti lain jika ada di AddressContext
      label: isEditing ? addressToEdit.label : "Alamat Baru",
      postalCode: isEditing ? addressToEdit.postalCode : "",
    };

    if (isEditing) {
      updateAddress(addressData);
    } else {
      addAddress(addressData);
    }
    navigation.goBack();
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
        <Text style={styles.headerTitle}>
          {isEditing ? "Ubah Alamat" : "Tambah Alamat Baru"}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <InputField
          label="Nama Penerima"
          value={recipientName}
          onChangeText={setRecipientName}
          placeholder="Masukkan nama lengkap penerima"
        />
        <InputField
          label="Nomor Telepon"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          placeholder="Masukkan nomor telepon aktif"
          keyboardType="phone-pad"
        />
        <InputField
          label="Alamat Lengkap"
          value={fullAddress}
          onChangeText={setFullAddress}
          placeholder="Contoh: Jl. Melati No. 10, RT 01/RW 02, Kel. Mawar, Kec. Anggrek, Kota Kembang, 12345"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </ScrollView>

      {/* Tombol Simpan */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveAddress}>
          <Text style={styles.saveButtonText}>Simpan Alamat</Text>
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
  scrollContent: { padding: 24 },
  inputContainer: { marginBottom: 20 },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 30,
    backgroundColor: "#F7EEDF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: "#57404C",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default AddAddressScreen;
