import React, { useState } from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import Forms from '../Forms';
import MiLista from '../IncidentList';
import imagen from '../imagen.png';

function App () {

  const [incidencias, setIncidencia] = useState([
    {
      id_incidencia: 1,
      id_usuario: 'e768590345h',
      titulo: 'Proyector averiado en aula 2',
      descripcion: 'El proyector no enciende y la lámpara parece dañada.',
      categoria: 'Hardware',
      nivel_urgencia: 'Alta',
      fecha_registro: '2025-10-03',
      estado: 'Abierta',
      ubicacion: 'A301'
    },
    {
      id_incidencia: 2,
      id_usuario: 'e235439802s',
      titulo: 'Ordenador de secretaría no enciende',
      descripcion: 'El equipo no responde al presionar el botón de encendido.',
      categoria: 'Hardware',
      nivel_urgencia: 'Media',
      fecha_registro: '2025-10-02',
      estado: 'En proceso',
      ubicacion: 'B205'
    },
    {
      id_incidencia: 3,
      id_usuario: 'e765849381b',
      titulo: 'Impresora sin conexión',
      descripcion: 'La impresora de la sala de profesores no aparece en red.',
      categoria: 'Red/Impresión',
      nivel_urgencia: 'Alta',
      fecha_registro: '2025-10-01',
      estado: 'Resuelta',
      ubicacion: 'Sala de profesores'
    }
  ]);

  const agregarIncidencia = (
    nuevo_titulo,
    nuevo_usuario,
    nuevo_descripcion,
    nuevo_categoria,
    nuevo_nivel_urgencia,
    nuevo_ubicacion,
    fechaFormateada
  ) => {

    const nuevo_id = incidencias.length + 1;

    const esDuplicado = incidencias.some(
      incidencia => incidencia.id_incidencia === nuevo_id
    );

    if (esDuplicado) {
      alert('ERROR: El número de incidencia ' + nuevo_id + ' ya existe. No se guardará.');
      return;
    }

    const nueva_incidencia = {
      id_incidencia: nuevo_id,
      id_usuario: nuevo_usuario,
      titulo: nuevo_titulo,
      descripcion: nuevo_descripcion,
      categoria: nuevo_categoria,
      nivel_urgencia: nuevo_nivel_urgencia,
      fecha_registro: fechaFormateada,
      estado: "Abierta",
      ubicacion: nuevo_ubicacion
    };

    setIncidencia([...incidencias, nueva_incidencia]);
  };

  return (
    <div 
      className='card' 
      style={{ 
        backgroundColor: '#000',
        color: '#d4af37',
        backgroundImage: `url(${imagen})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}>
      
      <Header 
        style={{
          backgroundColor: '#111',
          color: '#d4af37',
          padding: '20px',
          textAlign: 'center',
          borderBottom: '2px solid #d4af37'
        }}
      />

      <h2 className='mb-4 text-center'>Mi aplicación</h2>

      <div className="container-fluid mt-4 row">
        <main className='col-md-6'>
          <p>Bienvenido a mi aplicación, esto fue creado con Javascript</p>
          <MiLista incidencias={incidencias} />
        </main>

        <aside className='col-md-6'>
          <Forms agregarIncidencia={agregarIncidencia} />
        </aside>
      </div>

      <Footer 
        style={{
          backgroundColor: '#111',
          color: '#d4af37',
          padding: '20px',
          textAlign: 'center',
          marginTop: '30px',
          borderTop: '2px solid #d4af37'
        }}
      />

    </div>
  );
}

export default App;
