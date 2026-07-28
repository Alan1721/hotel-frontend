# Hotel Reservations — Frontend

**Universidad Politécnica Salesiana** | Ingeniería de Software | 2026
Trabajo Final (TFINAL) — Alan Franco Holguín

Frontend en **React + Vite** que consume el backend REST desarrollado en la
Tarea T02.03: [`hotel-reservations-api`](https://github.com/Alan1721/hotel-reservations-api)
(FastAPI + SQLite).

## Arquitectura

```
src/
├── api/
│   ├── client.js         # cliente fetch genérico (base URL, manejo de errores)
│   └── services.js       # funciones por endpoint (clientes, habitaciones, reservas, facturas)
├── context/
│   └── AuthContext.jsx   # estado de sesión en memoria
├── components/
│   ├── NavBar.jsx
│   └── Banner.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Clientes.jsx
│   ├── Habitaciones.jsx
│   ├── Reservas.jsx
│   └── Facturas.jsx
├── App.jsx                # enrutamiento (react-router-dom)
├── main.jsx
└── index.css               # sistema de diseño
```

## Módulos funcionales (mapeados a los RF del backend)

| Módulo | Página | Endpoints consumidos |
|---|---|---|
| Autenticación | `Login.jsx` | `POST /usuarios/login` |
| Clientes (RF-02) | `Clientes.jsx` | `GET/POST /clientes/`, `GET /clientes/{id}/reservas` |
| Habitaciones (RF-03) | `Habitaciones.jsx` | `GET /habitaciones/disponibles`, `POST /habitaciones/`, `PATCH /habitaciones/{id}/estado` |
| Reservas (RF-03) | `Reservas.jsx` | `GET /reservas/disponibilidad`, `POST /reservas/`, `POST /reservas/{id}/confirmar`, `/cancelar`, `/check-in`, `/check-out` |
| Facturación (RF-04, RF-05) | `Facturas.jsx` | `POST /facturas/` |

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd hotel-frontend

# 2. Instalar dependencias
npm install

# 3. Configurar la URL del backend
cp .env.example .env
# editar VITE_API_URL si el backend no corre en http://127.0.0.1:8000

# 4. Levantar el backend (en otra terminal, desde hotel-reservations-api)
uvicorn app.main:app --reload

# 5. Levantar el frontend
npm run dev
```

La app queda disponible en `http://localhost:5173`.

## Flujo de uso recomendado

1. Crear una habitación (`Habitaciones`).
2. Registrar un cliente (`Clientes`).
3. Buscar disponibilidad y crear una reserva (`Reservas`).
4. Confirmar la reserva y hacer check-in.
5. Al finalizar la estadía, hacer check-out.
6. Emitir la factura de la reserva (`Facturas`).

## Tecnologías

- **React 19** + **Vite** — SPA y tooling de build
- **react-router-dom** — enrutamiento entre módulos
- **fetch API** — consumo del backend REST (sin librerías adicionales)
- CSS propio (sin frameworks), con sistema de diseño en `index.css`

## Diseño

Paleta y tipografía inspiradas en un libro de recepción de hotel (tonos tinta
y latón, tipografía serif para títulos), para reforzar visualmente el dominio
del sistema.
