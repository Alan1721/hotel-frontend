import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../api/services";
import { useAuth } from "../context/AuthContext";
import Banner from "../components/Banner";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUsuario({ username, password });
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page page-narrow">
      <h1>Iniciar sesión</h1>
      <Banner type="error">{error}</Banner>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Usuario
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
      <p className="hint">
        Usa las credenciales creadas en el backend (endpoint{" "}
        <code>/usuarios/login</code>).
      </p>
    </div>
  );
}
