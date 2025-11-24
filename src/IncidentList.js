import React from "react";

function Milista(props){

  return(
    <div className="container md-3">
      <dl>
        {props.incidencias.map((i) => (
          <div key={i.id_incidencia} className="mb-4 pb-2 border-bottom">
            
            <dt className="text-titulopersonalizado"><strong>Título: </strong>{i.titulo} </dt>
            <dd className="text-muted"><strong>Descripción: </strong>{i.descripcion} </dd>
            <dd><strong>Usuario: </strong>{i.id_usuario} </dd>
            <dd><strong>Urgencia: </strong>{i.nivel_urgencia} </dd>
            <dd><strong>Ubicación: </strong>{i.ubicacion} </dd>
            <dd><strong>Fecha registro: </strong>{i.fecha_registro}</dd>
            <br />
          </div>
        ))}
      </dl>
    </div>
  );
}

export default Milista;
