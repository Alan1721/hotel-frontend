import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/clientes", label: "Clientes" },
  { to: "/habitaciones", label: "Habitaciones" },
  { to: "/reservas", label: "Reservas" },
  { to: "/facturas", label: "Facturas" },
];

export default function NavBar() {
  const { usuario, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">🏨 Hotel Reservas</div>
      <nav className="navbar-links">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="navbar-user">
        {usuario ? (
          <>
            <span>{usuario.nombre || usuario.username || "Usuario"}</span>
            <button onClick={logout} className="btn-link">
              Salir
            </button>
          </>
        ) : (
          <NavLink to="/login">Iniciar sesión</NavLink>
        )}
      </div>
    </header>
  );
}
