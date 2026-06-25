import React, { createContext, useState, useContext } from "react";
import { Alert } from "react-native";

// --- Data Dummy Awal ---
const initialAddressesData = [
  {
    id: "1",
    label: "Alamat Utama",
    recipientName: "Greta Annelise",
    phone: "081234567890",
    fullAddress: "Jl. Ketenangan No. 123, Komplek Aromaterapi, Jakarta Selatan",
    postalCode: "12345",
    isDefault: true,
  },
  {
    id: "2",
    label: "Alamat Kantor",
    recipientName: "Greta Annelise",
    phone: "081234567891",
    fullAddress: "Gedung Wangi, Lt. 10, Jl. Jenderal Harum, Jakarta Pusat",
    postalCode: "54321",
    isDefault: false,
  },
];

// 1. Buat Context
const AddressContext = createContext();

// 2. Buat Provider Component
export const AddressProvider = ({ children }) => {
  const [addresses, setAddresses] = useState(initialAddressesData);

  const addAddress = (newAddress) => {
    setAddresses((prev) => [
      ...prev,
      { ...newAddress, id: Date.now().toString() },
    ]);
    Alert.alert("Sukses", "Alamat berhasil disimpan!");
  };

  const updateAddress = (updatedAddress) => {
    setAddresses((prev) =>
      prev.map((addr) =>
        addr.id === updatedAddress.id ? updatedAddress : addr
      )
    );
    Alert.alert("Sukses", "Alamat berhasil diperbarui!");
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  const setAsDefault = (id) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === id }))
    );
    Alert.alert("Sukses", "Alamat utama berhasil diperbarui.");
  };

  const value = {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setAsDefault,
  };

  return (
    <AddressContext.Provider value={value}>{children}</AddressContext.Provider>
  );
};

// 3. Buat custom hook untuk menggunakan context
export const useAddresses = () => {
  return useContext(AddressContext);
};
