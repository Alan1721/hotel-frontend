import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Habitaciones from "./pages/Habitaciones";
import Reservas from "./pages/Reservas";
import Facturas from "./pages/Facturas";
import Login from "./pages/Login";

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/habitaciones" element={<Habitaciones />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/facturas" element={<Facturas />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}
