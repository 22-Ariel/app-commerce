import React, { createContext, useState, useContext, useMemo } from "react";
import { useAddresses } from "./AddressContext";

const CheckoutContext = createContext();

export const availableShippings = [
  { id: "1", name: "JNE REG", eta: "2-3 Hari", cost: 15000 },
  { id: "2", name: "J&T Express", eta: "1-2 Hari", cost: 18000 },
  { id: "3", name: "SiCepat REG", eta: "2-4 Hari", cost: 14000 },
];

export const availablePayments = [
  {
    id: "1",
    name: "Kartu Kredit / Debit",
    isDefault: true,
    icon: "credit-card",
  },
  {
    id: "2",
    name: "Transfer Bank",
    isDefault: false,
    icon: "repeat",
  },
  {
    id: "3",
    name: "GoPay",
    isDefault: false,
    icon: "smartphone",
  },
  {
    id: "4",
    name: "Bayar di Tempat (COD)",
    isDefault: false,
    icon: "dollar-sign",
  },
  // Tambahkan metode pembayaran lain di sini jika perlu
];

export const CheckoutProvider = ({ children }) => {
  const { addresses } = useAddresses();

  // State untuk data inti checkout
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  // State untuk pilihan pengguna
  const [address, setAddress] = useState(
    () => addresses.find((a) => a.isDefault) || addresses[0] || null
  );
  const [shipping, setShipping] = useState(availableShippings[0]);
  const [payment, setPayment] = useState(
    () => availablePayments.find((p) => p.isDefault) || availablePayments[0]
  );

  // Fungsi untuk memulai proses checkout
  const startCheckout = (cartItems, cartTotal) => {
    setItems(cartItems);
    setTotal(cartTotal);
  };

  // Fungsi untuk mengosongkan state setelah checkout selesai
  const clearCheckout = () => {
    setItems([]);
    setTotal(0);
  };

  // Hitung grandTotal
  const grandTotal = useMemo(
    () => total + (shipping?.cost || 0),
    [total, shipping]
  );

  const value = {
    items,
    total,
    address,
    shipping,
    payment,
    grandTotal,
    availableShippings, // <-- Ekspor ini agar bisa diakses ShippingScreen
    availablePayments, // <-- Ekspor ini agar bisa diakses PaymentScreen
    setAddress,
    setShipping,
    setPayment,
    startCheckout,
    clearCheckout,
  };

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
};
