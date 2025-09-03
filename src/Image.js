// src/Image.js
import React from "react";
import product from "./product";
import droneImg from "./images/drone.jpg";  // import de l'image locale

export default function Image() {
  return (
    <img
      src={droneImg}        // utilise l'image importée
      alt={product.name}
      className="img-fluid"
      style={{ width: "100%", height: "auto", borderRadius: "10px", marginBottom: "10px" }}
    />
  );
}
