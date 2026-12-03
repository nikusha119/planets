import { Routes, Route, Navigate } from "react-router-dom";
import Planet from "./pages/Planet";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/mercury" replace />} />
      <Route path="/:planetName" element={<Planet />} />
    </Routes>
  );
}