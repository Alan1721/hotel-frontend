import api from "./client";

// --- Usuarios ---
export const loginUsuario = (credenciales) =>
  api.post("/usuarios/login", credenciales);

// --- Clientes ---
export const listarClientes = () => api.get("/clientes/");
export const crearCliente = (cliente) => api.post("/clientes/", cliente);
export const historialReservasCliente = (id) =>
  api.get(`/clientes/${id}/reservas`);

// --- Habitaciones ---
export const listarHabitacionesDisponibles = () =>
  api.get("/habitaciones/disponibles");
export const crearHabitacion = (habitacion) =>
  api.post("/habitaciones/", habitacion);
export const cambiarEstadoHabitacion = (id, estado) =>
  api.patch(`/habitaciones/${id}/estado`, { estado });

// --- Reservas ---
export const buscarDisponibilidad = (fecha_inicio, fecha_fin) =>
  api.get("/reservas/disponibilidad", { fecha_inicio, fecha_fin });
export const crearReserva = (reserva) => api.post("/reservas/", reserva);
export const confirmarReserva = (id) =>
  api.post(`/reservas/${id}/confirmar`);
export const cancelarReserva = (id) => api.post(`/reservas/${id}/cancelar`);
export const checkInReserva = (id) => api.post(`/reservas/${id}/check-in`);
export const checkOutReserva = (id) => api.post(`/reservas/${id}/check-out`);

// --- Facturas ---
export const emitirFactura = (factura) => api.post("/facturas/", factura);
