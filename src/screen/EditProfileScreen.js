import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker"; // Import ImagePicker
import { Feather } from "@expo/vector-icons";
import { useUser } from "./UserContext"; // <-- 1. Import useUser

// Komponen Input Kustom
const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#919191"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
    />
  </View>
);

const EditProfileScreen = ({ navigation }) => {
  const { user, updateUser } = useUser(); // <-- 2. Ambil data dan fungsi dari context

  // State lokal untuk form, diinisialisasi dengan data dari context
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [imageUri, setImageUri] = useState(user.profileImage); // State untuk URI gambar

  const handleSaveChanges = () => {
    // 3. Panggil updateUser dengan data baru dari form
    updateUser({
      name: name,
      email: email,
      profileImage: imageUri, // Simpan URI gambar yang baru
      // Anda bisa menambahkan logika untuk phone atau field lain di sini
    });
    Alert.alert("Sukses", "Perubahan profil berhasil disimpan.");
    navigation.goBack();
  };

  const handlePickImage = async () => {
    // Meminta izin untuk mengakses galeri
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Izin Diperlukan",
        "Maaf, kami memerlukan izin untuk mengakses galeri Anda."
      );
      return;
    }

    // Membuka galeri gambar
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images, // Menggunakan enum yang baru
      allowsEditing: true,
      aspect: [1, 1], // Rasio aspek persegi untuk foto profil
      quality: 1,
    });

    if (!result.canceled) {
      // `result.assets[0].uri` adalah path lokal ke gambar yang dipilih
      setImageUri(result.assets[0].uri);
    }
  };

  // Menentukan sumber gambar yang valid dengan fallback.
  let imageSource;
  if (imageUri) {
    // Jika imageUri ada (dari state), gunakan itu.
    imageSource = typeof imageUri === "string" ? { uri: imageUri } : imageUri;
  } else {
    // Fallback ke gambar default jika user.profileImage tidak ada atau kosong
    imageSource = require("../../assets/images/auraluna-logo.png"); // Menggunakan logo sebagai fallback
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Feather name="arrow-left" size={26} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profil</Text>
        </View>

        {/* Foto Profil */}
        <View style={styles.profilePicContainer}>
          <Image source={imageSource} style={styles.profilePic} />
          <TouchableOpacity style={styles.editIcon} onPress={handlePickImage}>
            <Feather name="camera" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Form Input */}
        <CustomInput
          label="Nama Lengkap"
          placeholder="Masukkan nama Anda"
          value={name}
          onChangeText={setName}
        />
        <CustomInput
          label="Email"
          placeholder="Masukkan email Anda"
          value={email}
          onChangeText={setEmail}
        />

        {/* Tombol Simpan */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
          <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EEDF" },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 50 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
    paddingBottom: 16,
    position: "relative",
  },
  backButton: { position: "absolute", left: 0, padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#000" },
  profilePicContainer: {
    alignSelf: "center",
    marginVertical: 20,
    position: "relative",
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#EDE5D7",
  },
  editIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#57404C",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: { marginBottom: 20 },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    height: 52,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  saveButton: {
    backgroundColor: "#57404C",
    height: 54,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default EditProfileScreen;
