import { Route, Routes } from "react-router-dom";
import { HomeFeature } from "../features/home";
import { ServicesFeature } from "../features/services";
import { AboutFeature } from "../features/about";
import { ContactFeature } from "../features/contact";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeFeature />} />
      <Route path="/services" element={<ServicesFeature />} />
      <Route path="/about" element={<AboutFeature />} />
      <Route path="/contact" element={<ContactFeature />} />
      {/* 404 Page could be added here */}
      <Route path="*" element={<HomeFeature />} />
    </Routes>
  );
};
