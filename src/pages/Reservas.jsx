import { useState } from "react";
import {
  buscarDisponibilidad,
  crearReserva,
  confirmarReserva,
  cancelarReserva,
  checkInReserva,
  checkOutReserva,
} from "../api/services";
import Banner from "../components/Banner";

export default function Reservas() {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [disponibilidad, setDisponibilidad] = useState([]);
  const [clienteId, setClienteId] = useState("");
  const [habitacionId, setHabitacionId] = useState("");
  const [reservaId, setReservaId] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [ultimaReserva, setUltimaReserva] = useState(null);

  async function buscar(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await buscarDisponibilidad(fechaInicio, fechaFin);
      setDisponibilidad(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function crear(e) {
    e.preventDefault();
    setError("");
    setOk("");
    if (fechaInicio && fechaFin && fechaFin <= fechaInicio) {
      setError("La fecha fin debe ser posterior a la fecha inicio.");
      return;
    }
    try {
      const reserva = await crearReserva({
        cliente_id: Number(clienteId),
        habitacion_id: Number(habitacionId),
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
      });
      setUltimaReserva(reserva);
      setReservaId(reserva.id);
      setOk(`Reserva #${reserva.id} creada. Habitación pasa a "Reservada".`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function accion(fn, mensaje) {
    setError("");
    setOk("");
    if (!reservaId) {
      setError("Ingresa el ID de la reserva primero.");
      return;
    }
    try {
      const data = await fn(reservaId);
      setUltimaReserva(data);
      setOk(mensaje);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h1>Reservas</h1>
      <Banner type="error">{error}</Banner>
      <Banner type="success">{ok}</Banner>

      <h2>1. Buscar disponibilidad</h2>
      <form onSubmit={buscar} className="form form-row">
        <label>
          Fecha inicio
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
          />
        </label>
        <label>
          Fecha fin
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            required
          />
        </label>
        <button type="submit">Buscar</button>
      </form>

      {disponibilidad.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Número</th>
              <th>Tipo</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {disponibilidad.map((h) => (
              <tr key={h.id}>
                <td>{h.id}</td>
                <td>{h.numero}</td>
                <td>{h.tipo}</td>
                <td>{h.precio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>2. Crear reserva</h2>
      <form onSubmit={crear} className="form form-row">
        <label>
          ID Cliente
          <input
            value={clienteId}
            onChange={(e) => setClienteId(e.target.value)}
            required
          />
        </label>
        <label>
          ID Habitación
          <input
            value={habitacionId}
            onChange={(e) => setHabitacionId(e.target.value)}
            required
          />
        </label>
        <button type="submit">Crear reserva</button>
      </form>

      <h2>3. Gestionar ciclo de vida de una reserva</h2>
      <div className="form form-row">
        <label>
          ID Reserva
          <input
            value={reservaId}
            onChange={(e) => setReservaId(e.target.value)}
          />
        </label>
        <button onClick={() => accion(confirmarReserva, "Reserva confirmada.")}>
          Confirmar
        </button>
        <button onClick={() => accion(checkInReserva, "Check-in realizado.")}>
          Check-in
        </button>
        <button onClick={() => accion(checkOutReserva, "Check-out realizado.")}>
          Check-out
        </button>
        <button
          className="btn-danger"
          onClick={() => accion(cancelarReserva, "Reserva cancelada.")}
        >
          Cancelar
        </button>
      </div>

      {ultimaReserva && (
        <pre className="panel code-block">
          {JSON.stringify(ultimaReserva, null, 2)}
        </pre>
      )}
    </div>
  );
}
