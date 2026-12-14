import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">Kodigo Music</NavLink>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/biblioteca">Biblioteca</NavLink>
        <NavLink to="/agregar">Agregar</NavLink>
      </nav>
    </header>
  );
}
