import AppRoutes from './routes/AppRoutes.jsx'

/*
 * App.jsx — Componente raíz de la aplicación.
 * Su única responsabilidad es renderizar el sistema de rutas (AppRoutes).
 * Los Providers (tema, usuario, carrito) ya se aplicaron en main.jsx.
 */
export default function App() {
  return <AppRoutes />
}
