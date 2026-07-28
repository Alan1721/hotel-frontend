import { useEffect, useState } from "react";
import {
  listarHabitacionesDisponibles,
  crearHabitacion,
  cambiarEstadoHabitacion,
} from "../api/services";
import Banner from "../components/Banner";

const empty = { numero: "", tipo: "Sencilla", precio: "" };
const ESTADOS = ["Disponible", "Reservada", "Ocupada", "Mantenimiento"];

export default function Habitaciones() {
  const [habitaciones, setHabitaciones] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  function cargar() {
    listarHabitacionesDisponibles()
      .then(setHabitaciones)
      .catch((err) => setError(err.message));
  }

  useEffect(cargar, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setOk("");
    try {
      await crearHabitacion({ ...form, precio: Number(form.precio) });
      setForm(empty);
      setOk("Habitación creada correctamente.");
      cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function cambiarEstado(hab, estado) {
    setError("");
    try {
      await cambiarEstadoHabitacion(hab.id, estado);
      cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h1>Habitaciones</h1>
      <Banner type="error">{error}</Banner>
      <Banner type="success">{ok}</Banner>

      <div className="two-col">
        <div>
          <h2>Registrar habitación</h2>
          <form onSubmit={handleSubmit} className="form">
            <label>
              Número
              <input
                value={form.numero}
                onChange={(e) => setForm({ ...form, numero: e.target.value })}
                required
              />
            </label>
            <label>
              Tipo
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              >
                <option>Sencilla</option>
                <option>Doble</option>
                <option>Suite</option>
              </select>
            </label>
            <label>
              Precio por noche
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.precio}
                onChange={(e) => setForm({ ...form, precio: e.target.value })}
                required
              />
            </label>
            <button type="submit">Crear habitación</button>
          </form>
        </div>

        <div>
          <h2>Disponibles</h2>
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Tipo</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Cambiar estado</th>
              </tr>
            </thead>
            <tbody>
              {habitaciones.map((h) => (
                <tr key={h.id}>
                  <td>{h.numero}</td>
                  <td>{h.tipo}</td>
                  <td>{h.precio}</td>
                  <td>
                    <span className={`badge badge-${h.estado?.toLowerCase()}`}>
                      {h.estado}
                    </span>
                  </td>
                  <td>
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value) cambiarEstado(h, e.target.value);
                        e.target.value = "";
                      }}
                    >
                      <option value="" disabled>
                        Elegir...
                      </option>
                      {ESTADOS.map((e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {habitaciones.length === 0 && (
                <tr>
                  <td colSpan={5}>No hay habitaciones disponibles.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
