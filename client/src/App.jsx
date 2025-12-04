import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SpotPage from "./pages/SpotPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/spots/:id" element={<SpotPage />} />
    </Routes>
  );
}
