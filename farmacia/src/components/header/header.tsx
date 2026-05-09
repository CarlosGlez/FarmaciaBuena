import "./header.css";
import logo from "../../assets/esnupi.jpg";

interface Props {
  valortotal: number;
  orden: string;
  setOrden: (valor: string) => void;
}

function Header({ valortotal, orden, setOrden }: Props) {
  return (
    <div className="header">
      <div className="header-left">
        <img
          src={logo}
          alt="Logo"
          className="logo"
        />
        <div>
          <h1>Super Farmacia</h1>
          <h2>
            Total inventario: ${valortotal.toFixed(2)}
          </h2>
        </div>
      </div>
      <select
        value={orden}
        onChange={(e) => setOrden(e.target.value)}
      >
        <option value="">
          Sin orden
        </option>
        <option value="nombre-asc">
          Nombre A-Z
        </option>
        <option value="nombre-desc">
          Nombre Z-A
        </option>
        <option value="precio-asc">
          Precio menor-mayor
        </option>
        <option value="precio-desc">
          Precio mayor-menor
        </option>
      </select>
    </div>
  );
}

export default Header;