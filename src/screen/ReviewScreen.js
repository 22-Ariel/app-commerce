import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const ReviewScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert("Peringatan", "Mohon berikan rating bintang.");
      return;
    }
    if (review.trim() === "") {
      Alert.alert("Peringatan", "Mohon tulis ulasan Anda.");
      return;
    }

    // Logika untuk mengirim ulasan ke backend
    console.log({
      productId: product.id,
      rating,
      review,
    });

    Alert.alert("Terima Kasih!", "Ulasan Anda telah berhasil dikirim.", [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beri Ulasan</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.productInfo}>
          <Image source={product.image} style={styles.productImage} />
          <Text style={styles.productName}>{product.name}</Text>
        </View>

        <Text style={styles.label}>Rating Anda</Text>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRating(star)}>
              <Feather
                name="star"
                size={32}
                style={[
                  styles.star,
                  { color: star <= rating ? "#FFC107" : "#E0E0E0" },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Ulasan Anda</Text>
        <TextInput
          style={styles.textInput}
          multiline
          placeholder="Bagaimana pendapat Anda tentang produk ini?"
          value={review}
          onChangeText={setReview}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Kirim Ulasan</Text>
        </TouchableOpacity>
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
  },
  scrollContainer: { padding: 20 },
  productInfo: { alignItems: "center", marginBottom: 20 },
  productImage: { width: 100, height: 100, borderRadius: 12, marginBottom: 12 },
  productName: { fontSize: 18, fontWeight: "bold", textAlign: "center" },
  label: { fontSize: 16, fontWeight: "600", color: "#333", marginTop: 20 },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  star: { marginHorizontal: 5 },
  textInput: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 15,
    height: 120,
    textAlignVertical: "top",
    marginTop: 10,
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: "#57404C",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 30,
  },
  submitButtonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});

export default ReviewScreen;
