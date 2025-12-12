import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">FitManager</div>
      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/students">Alumnos</Link>
        <Link to="/meals">Dietas</Link>
        <Link to="/trainings">Entrenamientos</Link>
        <Link to="/payments">Pagos</Link>
      </nav>
    </header>
  );
}
