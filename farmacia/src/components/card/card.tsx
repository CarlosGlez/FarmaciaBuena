import "./card.css";
import { useState } from "react";

interface MedicamentoActualizado {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  tipo: string;
}

interface Props {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  tipo: string;
  eliminar: (id: number) => void;
  actualizar: (id: number, datos: MedicamentoActualizado) => void;
}

function Card({ id, nombre, descripcion, precio, stock, tipo, eliminar, actualizar }: Props) {
  const [editar, setEditar] = useState(false);
  const [nombreEditar, setNombreEditar] = useState(nombre);
  const [descripcionEditar, setDescripcionEditar] = useState(descripcion);
  const [precioEditar, setPrecioEditar] = useState(precio);
  const [stockEditar, setStockEditar] = useState(stock);
  const [tipoEditar, setTipoEditar] = useState(tipo);

  const handleEditar = () => {
    setNombreEditar(nombre);
    setDescripcionEditar(descripcion);
    setPrecioEditar(precio);
    setStockEditar(stock);
    setTipoEditar(tipo);
    setEditar(true);
  };

  const handleVender = () => {
  if (stock > 0) {
    const nuevoStock = stock - 1;
    actualizar(id, { 
      nombre, 
      descripcion, 
      precio, 
      stock: nuevoStock, 
      tipo, 
    });
    if (nuevoStock < 5) {
      alert(`Ya casi no hay "${nombre}" Quedan ${nuevoStock} unidades`);
    }
  } else {
    alert("Ya no hay nada");
  }
};

  const handleEliminarAbsoluto = () => {
    if (window.confirm(`Se va a borrar "${nombre}"`)) {
      eliminar(id);
    }
  };

  const handleGuardar = () => {
    actualizar(id, {
      nombre: nombreEditar,
      descripcion: descripcionEditar,
      precio: precioEditar,
      stock: stockEditar,
      tipo: tipoEditar,
    });
    setEditar(false);
  };

  return (
    <div className="card">
      {editar ? (
        <div className="info">
          <input value={nombreEditar} onChange={(e) => setNombreEditar(e.target.value)} placeholder="Nombre" />
          <input value={descripcionEditar} onChange={(e) => setDescripcionEditar(e.target.value)} placeholder="Descripción" />
          <input type="number" value={precioEditar} onChange={(e) => setPrecioEditar(Number(e.target.value))} placeholder="Precio" />
          <input type="number" value={stockEditar} onChange={(e) => setStockEditar(Number(e.target.value))} placeholder="Stock" />
          <input value={tipoEditar} onChange={(e) => setTipoEditar(e.target.value)} placeholder="Tipo" />
          <button onClick={handleGuardar}>Guardar</button>
          <button onClick={() => setEditar(false)}>Cancelar</button>
        </div>
      ) : (
        <div className="info">
          <h3>{nombre}</h3>
          <p>{descripcion}</p>
          <p>Precio: ${precio}</p>
          <p>Stock: {stock}</p>
          <p>Tipo: {tipo}</p>
          
          <button className="btn btn-edit" onClick={handleEditar}>Editar</button>
          <button className="btn btn-sell" onClick={handleVender}>Vender</button>
          <button className="btn btn-delete" onClick={handleEliminarAbsoluto}>Eliminar</button>
        </div>
      )}
    </div>
  );
}

export default Card;