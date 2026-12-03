import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Planet from "./pages/Planet";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/mercury" replace />} />
        <Route path="/:planetName" element={<Planet />} />
      </Routes>
    </>
  );
}