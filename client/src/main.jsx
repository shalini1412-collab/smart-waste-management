import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import Auth from "./pages/Auth";
import ReportForm from "./pages/ReportForm";
import MyReports from "./pages/MyReports";
import Admin from "./pages/Admin";
import "./style.css";

const home = (role) => (role === "admin" ? "/admin" : "/my");
function Private({ role, children }) {
  const current = localStorage.getItem("role");
  if (!current) return <Navigate to="/login" />;
  return current === role ? children : <Navigate to={home(current)} />;
}
function logout() { localStorage.clear(); location.href = "/login"; }
function App() {
  const role = localStorage.getItem("role");
  return (
    <BrowserRouter>
      <nav>
        <b>Waste Reports</b>
        {role === "user" && <><Link to="/report">Report garbage</Link><Link to="/my">My reports</Link></>}
        {role && <button onClick={logout}>Log out</button>}
      </nav>
      <main>
        <Routes>
          <Route path="/login" element={<Auth key="l" />} />
          <Route path="/register" element={<Auth key="r" register />} />
          <Route path="/report" element={<Private role="user"><ReportForm /></Private>} />
          <Route path="/my" element={<Private role="user"><MyReports /></Private>} />
          <Route path="/admin" element={<Private role="admin"><Admin /></Private>} />
          <Route path="*" element={<Navigate to={role ? home(role) : "/login"} />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")).render(<App />);
