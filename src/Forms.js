import React from "react";
import './Form.css';

function Forms(props) {

  const envioFormulario = (event) => {
    event.preventDefault();
    const form = event.target;

    props.agregarIncidencia(
      form.titulo.value,
      form.usuario.value,
      form.descripcion.value,
      form.categoria.value,
      form.nivel.value,
      form.ubicacion.value,
      form.fecha.value
    );
  };

  return (
    <div 
      className="card p-4"
      style={{
        backgroundColor: "#111",
        color: "#d4af37",
        border: "1px solid #d4af37",
        borderRadius: "10px"
      }}
    >
      <h2 className="card-title mb-4 text-center">Registrar incidencia</h2>

      <form onSubmit={envioFormulario}>

        <div>
          <label className="mb-3 form-label">Título</label>
          <input type="text" name="titulo" required className="mb-3 form-control" />
        </div>

        <div>
          <label className="mb-3 form-label">Usuario</label>
          <input type="text" name="usuario" required className="mb-3 form-control"/>
        </div>

        <div className="elemento-form">
          <label>Descripción</label>
          <textarea name="descripcion" required></textarea>
        </div>

        <div className="elemento-form">
          <label>Categoría</label>
          <select name="categoria" required>
            <option value="">Seleccionar...</option>
            <option>Hardware</option>
            <option>Software</option>
            <option>Conectividad</option>
            <option>Usuarios</option>
            <option>Infraestructura</option>
          </select>
        </div>

        <div className="elemento-form">
          <label>Nivel de urgencia</label>
          <select name="nivel" required>
            <option value="">Seleccionar...</option>
            <option>Alta</option>
            <option>Media</option>
            <option>Baja</option>
          </select>
        </div>

        <div className="elemento-form">
          <label>Ubicación</label>
          <input type="text" name="ubicacion" required />
        </div>

        <div className="elemento-form">
          <label>Fecha registro</label>
          <input type="date" name="fecha" required />
        </div>

        <button 
          type="submit" 
          className="btn mx-auto d-grid"
          style={{
            backgroundColor: "#d4af37",
            color: "#000",
            fontWeight: "bold",
            border: "none",
            padding: "10px",
            borderRadius: "6px"
          }}
        >
          Registrar
        </button>

      </form>
    </div>
  );
}

export default Forms;
