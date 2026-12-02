import { Navigate, Route, Routes } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute.jsx";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Cars from "./pages/Cars.jsx";
import Reservations from "./pages/Reservations.jsx";
import { useAuth } from "./contexts/AuthContext.jsx";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </>
  );
}

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/carros" replace /> : <Login />} />
      <Route path="/cadastro" element={user ? <Navigate to="/carros" replace /> : <Register />} />
      <Route element={<PrivateRoute />}>
        <Route path="/carros" element={<Layout><Cars /></Layout>} />
        <Route path="/reservas" element={<Layout><Reservations /></Layout>} />
      </Route>
      <Route path="*" element={<Navigate to="/carros" replace />} />
    </Routes>
  );
}
