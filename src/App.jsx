import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Servicios from "./pages/Servicios";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/servicios" element={<Servicios />} />
    </Routes>
  );
}