// src/App.js
import React from "react";
import { Card, Container } from "react-bootstrap";

// Import de ton image (mets le bon chemin : "image" ou "assets")
import saliouImg from "./images/saliou.jpg";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

// Fournir ton prénom ici
const firstName = "Saliou"; // ou "" si pas de prénom

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      {/* Carte produit */}
      <Card
        style={{
          width: "22rem",
          textAlign: "center",
          padding: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          borderRadius: "10px",
        }}
      >
        <Image />
        <Name />
        <Price />
        <Description />
      </Card>

      {/* Message sous la carte */}
      <div className="mt-4 text-center">
        {firstName ? (
          <>
            <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
              Bonjour {firstName} !
            </p>
            <div
  style={{
    display: "inline-block",
    position: "relative",
    borderRadius: "50%",
    padding: "5px",
    background: "linear-gradient(45deg, #FFD700, #FF4500)",
    boxShadow: "0 0 15px rgba(255,165,0,0.7)",
    marginTop: "-10px"   // 🔹 mets une valeur négative pour remonter l’avatar
  }}
>
  <img
    src={saliouImg}
    alt={`Avatar de ${firstName}`}
    style={{
      borderRadius: "50%",
      border: "3px solid #007bff",
      width: "80px",
      height: "80px",
      objectFit: "cover"
    }}
  />
</div>

          </>
        ) : (
          <p>Bonjour !</p>
        )}
      </div>
    </Container>
  );
}

export default App;
