import { useState } from "react";
import { emitirFactura } from "../api/services";
import Banner from "../components/Banner";

export default function Facturas() {
  const [reservaId, setReservaId] = useState("");
  const [error, setError] = useState("");
  const [factura, setFactura] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setFactura(null);
    try {
      const data = await emitirFactura({ reserva_id: Number(reservaId) });
      setFactura(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page page-narrow">
      <h1>Facturas</h1>
      <Banner type="error">{error}</Banner>
      <form onSubmit={handleSubmit} className="form">
        <label>
          ID de la reserva a facturar
          <input
            value={reservaId}
            onChange={(e) => setReservaId(e.target.value)}
            required
          />
        </label>
        <button type="submit">Emitir factura</button>
      </form>

      {factura && (
        <div className="panel">
          <h2>Factura emitida</h2>
          <pre className="code-block">{JSON.stringify(factura, null, 2)}</pre>
        </div>
      )}

      <p className="hint">
        Al emitir la factura, el backend registra el ingreso automáticamente
        (Control Financiero, RF-05).
      </p>
    </div>
  );
}
