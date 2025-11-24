import React from "react";
import icon from '../icon.png';

class Header extends React.Component {
  render() {
    return (
      <div 
        className="text-center p-3"
        style={{
          backgroundColor: "#000",
          color: "#d4af37",
          borderBottom: "2px solid #d4af37",
        }}
      >
        <img 
          src={icon} 
          alt="Descripcion de la imagen" 
          width="100px" 
          style={{ filter: "drop-shadow(0 0 4px #d4af37)" }}
        />
        <h3 style={{ marginTop: "10px" }}>Bienvenido a la página de contactos</h3>
      </div>
    );
  }
}

export default Header;
