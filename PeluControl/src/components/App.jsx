import { useState } from "react";
import { clientesIniciales } from "../data/clientes.js";
import "../css/App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");

  const handleChange = (e) => {
    setBusqueda(e.target.value);
  };

  const clientesFiltrados = clientesIniciales.filter((cliente) => {
    const texto = busqueda.toLowerCase();
    return (
      cliente.nombre.toLowerCase().includes(texto) ||
      cliente.telefono.includes(texto)
    );
  });

  return (
    <div id="content">
      <input
        type="text"
        placeholder="Datos del empleado"
        value={busqueda}
        onChange={handleChange}
      />

      {/* Se emplea un operador terniario para poder variar entre
      // la búsqueda en la que no se ha encontrado nada y el caso 
      // en el que sí se encuentra */}
      {clientesFiltrados.length === 0 ? (
        <p>No se encontró ningún cliente.</p>
      ) : (
        <ul>
          {clientesFiltrados.map((cliente) => (
            <li key={cliente.id}>
              {cliente.id}. <b>{cliente.nombre}</b> - {cliente.telefono}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
