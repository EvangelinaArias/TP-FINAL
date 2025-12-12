import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import Diets from "./pages/Diets";
import Payments from "./pages/Payments";
import Trainings from "./pages/Trainings";
import Meals from "./pages/Meals";
import NotFound from "./pages/NotFound";

import "./styles/app.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Páginas principales */}
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/diets" element={<Diets />} />
        <Route path="/payments" element={<Payments />} />

        {/* Secciones secundarias */}
        <Route path="/trainings" element={<Trainings />} />
        <Route path="/meals" element={<Meals />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
