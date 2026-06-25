import React, { createContext, useState, useContext } from "react";

// Data awal pengguna (bisa diganti dengan data dari API)
const initialUser = {
  name: "Greta Annelise",
  email: "greta.annelise@example.com",
  phone: "081234567890",
  profileImage: "https://i.pravatar.cc/150?u=greta",
};

// 1. Buat Context
const UserContext = createContext();

// 2. Buat Provider
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(initialUser);

  // Fungsi untuk memperbarui data pengguna
  const updateUser = (newUserData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...newUserData,
    }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

// 3. Buat Custom Hook untuk kemudahan penggunaan
export const useUser = () => {
  return useContext(UserContext);
};
