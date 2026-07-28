import { useEffect, useState } from "react";
import { listarClientes, listarHabitacionesDisponibles } from "../api/services";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [clientes, setClientes] = useState([]);
  const [habitaciones, setHabitaciones] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([listarClientes(), listarHabitacionesDisponibles()])
      .then(([c, h]) => {
        setClientes(c || []);
        setHabitaciones(h || []);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="page">
      <h1>Dashboard</h1>
      {error && <p className="banner banner-error">{error}</p>}
      <div className="cards">
        <div className="card">
          <h2>{clientes.length}</h2>
          <p>Clientes registrados</p>
          <Link to="/clientes">Ver clientes →</Link>
        </div>
        <div className="card">
          <h2>{habitaciones.length}</h2>
          <p>Habitaciones disponibles</p>
          <Link to="/habitaciones">Ver habitaciones →</Link>
        </div>
        <div className="card">
          <h2>+</h2>
          <p>Crear una nueva reserva</p>
          <Link to="/reservas">Ir a reservas →</Link>
        </div>
      </div>

      <div className="flow-guide">
        <h3>Flujo típico del sistema</h3>
        <ol>
          <li>Crear una habitación (si aún no existe).</li>
          <li>Registrar un cliente.</li>
          <li>Buscar disponibilidad y crear una reserva.</li>
          <li>Confirmar la reserva y hacer check-in.</li>
          <li>Al salir, hacer check-out.</li>
          <li>Emitir la factura de la reserva.</li>
        </ol>
      </div>
    </div>
  );
}
