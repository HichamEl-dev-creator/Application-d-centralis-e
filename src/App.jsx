import { Navigate, Route, Routes } from "react-router-dom";
import { DappProvider } from "./lib/useDapp.js";
import Home from "./pages/Home.jsx";
import ExercisePage from "./pages/ExercisePage.jsx";

export default function App() {
  return (
    <DappProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exercice/:id" element={<ExercisePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DappProvider>
  );
}
