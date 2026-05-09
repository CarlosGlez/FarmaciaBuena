import "./App.css";
import { useState } from "react";
import { Card, Formulario, Header } from "./components";
import useDatos from "./hooks/useDatos";

function App() {
  const {
    datos,
    insertar,
    actualizar,
    eliminar,
    valortotal
  } = useDatos();

  const [orden, setOrden] = useState("");
  const datosOrdenados = orden === "" ? datos : [...datos].sort((a, b) => {
    switch (orden) {
      case "nombre-asc":
        return a.nombre.localeCompare(b.nombre);
      case "nombre-desc":
        return b.nombre.localeCompare(a.nombre);
      case "precio-asc":
        return a.precio - b.precio;
      case "precio-desc":
        return b.precio - a.precio;
      default:
        return 0;
    }
  });

  return (
    <div className="App">
      <Header
        valortotal={valortotal}
        orden={orden}
        setOrden={setOrden}
      />
      <div className="contenido">
        <Formulario insertar={insertar} />
        <div className="card-container">
          {datosOrdenados.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              nombre={item.nombre}
              descripcion={item.descripcion}
              precio={item.precio}
              stock={item.stock}
              tipo={item.tipo}
              eliminar={eliminar}
              actualizar={actualizar}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;