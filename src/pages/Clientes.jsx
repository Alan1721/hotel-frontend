import { useEffect, useState } from "react";
import {
  listarClientes,
  crearCliente,
  historialReservasCliente,
} from "../api/services";
import Banner from "../components/Banner";

const empty = { nombre: "", apellido: "", email: "", telefono: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [historial, setHistorial] = useState(null);
  const [historialCliente, setHistorialCliente] = useState(null);
  const [loading, setLoading] = useState(true);

  function cargar() {
    setLoading(true);
    listarClientes()
      .then(setClientes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(cargar, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setOk("");
    if (!EMAIL_RE.test(form.email)) {
      setError("Ingresa un email válido.");
      return;
    }
    try {
      await crearCliente(form);
      setForm(empty);
      setOk("Cliente creado correctamente.");
      cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function verHistorial(cliente) {
    setError("");
    setHistorialCliente(cliente);
    try {
      const data = await historialReservasCliente(cliente.id);
      setHistorial(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h1>Clientes</h1>
      <Banner type="error">{error}</Banner>
      <Banner type="success">{ok}</Banner>

      <div className="two-col">
        <div>
          <h2>Registrar cliente</h2>
          <form onSubmit={handleSubmit} className="form">
            <label>
              Nombre
              <input
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
              />
            </label>
            <label>
              Apellido
              <input
                value={form.apellido}
                onChange={(e) =>
                  setForm({ ...form, apellido: e.target.value })
                }
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </label>
            <label>
              Teléfono
              <input
                value={form.telefono}
                onChange={(e) =>
                  setForm({ ...form, telefono: e.target.value })
                }
              />
            </label>
            <button type="submit">Crear cliente</button>
          </form>
        </div>

        <div>
          <h2>Listado</h2>
          {loading && <p className="hint">Cargando clientes...</p>}
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    {c.nombre} {c.apellido}
                  </td>
                  <td>{c.email}</td>
                  <td>
                    <button className="btn-link" onClick={() => verHistorial(c)}>
                      Ver reservas
                    </button>
                  </td>
                </tr>
              ))}
              {clientes.length === 0 && (
                <tr>
                  <td colSpan={4}>No hay clientes registrados aún.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {historialCliente && (
        <div className="panel">
          <h3>
            Historial de reservas — {historialCliente.nombre}{" "}
            {historialCliente.apellido}
          </h3>
          {Array.isArray(historial) && historial.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Reserva</th>
                  <th>Habitación</th>
                  <th>Estado</th>
                  <th>Fecha inicio</th>
                  <th>Fecha fin</th>
                </tr>
              </thead>
              <tbody>
                {historial.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.habitacion_id ?? r.habitacion?.numero}</td>
                    <td>{r.estado}</td>
                    <td>{r.fecha_inicio}</td>
                    <td>{r.fecha_fin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Este cliente aún no tiene reservas.</p>
          )}
        </div>
      )}
    </div>
  );
}
