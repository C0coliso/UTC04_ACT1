import React from "react";

class Footer extends React.Component {
  render() {
    return (
      <div 
        className="text-center p-3" 
        style={{
          backgroundColor: "#000",
          color: "#d4af37",
          borderTop: "2px solid #d4af37",
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
        }}
      >
        <h3>Lorem Ipsum</h3>
        <p>Copyright © 2025 Christian</p>
      </div>
    );
  }
}

export default Footer;
