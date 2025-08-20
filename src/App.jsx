import React from "react";
import { Routes, Route } from "react-router-dom";
import MyntraHome from "./pages/MyntraHome";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Bag from "./pages/Bag";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MyntraHome />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/bag" element={<Bag />} />
    </Routes>
  );
}
