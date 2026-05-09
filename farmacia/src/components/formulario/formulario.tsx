import "./formulario.css";
import { useState } from "react";

interface Props {
  insertar: (
    nombre: string,
    descripcion: string,
    precio: number,
    stock: number,
    tipo: string
  ) => void;
}

function Formulario({ insertar }: Props) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState(0);
  const [stock, setStock] = useState(0);
  const [tipo, setTipo] = useState("");

  const handleInsertar = () => {
    if (!nombre) {
      alert("El nombre es obligatorio");
      return;
    }

    if (precio <= 0) {
      alert("El precio debe ser mayor a 0");
      return;
    }

    if (stock < 0) {
      alert("El stock no puede ser negativo");
      return;
    }

    if (!tipo) {
      alert("El tipo es obligatorio");
      return;
    }

    insertar(nombre, descripcion, precio, stock, tipo);

    setNombre("");
    setDescripcion("");
    setPrecio(0);
    setStock(0);
    setTipo("");
  };

  return (
  <div className="formulario">
    <h2>Nuevo Medicamento</h2>

    <div>
      <label>Nombre del medicamento</label>
      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Ej. Ibuprofeno"
      />
    </div>

    <div>
      <label>Descripción</label>
      <input
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        placeholder="Ej. Antiinflamatorio"
      />
    </div>

    <div>
      <label>Precio</label>
      <input
        type="number"
        value={precio}
        onChange={(e) => setPrecio(Number(e.target.value))}
        placeholder="Ej. 120"
      />
    </div>

    <div>
      <label>Stock</label>
      <input
        type="number"
        value={stock}
        onChange={(e) => setStock(Number(e.target.value))}
        placeholder="Ej. 15"
      />
    </div>

    <div>
      <label>Tipo</label>
      <input
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
        placeholder="Ej. Analgésico"
      />
    </div>

    <button onClick={handleInsertar}>
      Insertar
    </button>
  </div>
);

}

export default Formulario;