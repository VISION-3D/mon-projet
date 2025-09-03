import React from "react";
import saliou from "./images/saliou.jpg"; // Assure-toi que ton image est ici

const firstName = "Saliou"; // Ton prénom

export default function GreetingCard() {
  return (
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
          marginTop: "10px"
        }}
      >
        <img
          src={saliouImg} // ton image ici
          alt={`Avatar de ${firstName}`}
          style={{
            borderRadius: "50%",
            border: "3px solid white",
            width: "50px",
            height: "50px",
            objectFit: "cover",
            transition: "transform 0.3s"
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        />
      </div>
    </>
  ) : (
    <p>Bonjour !</p>
  )}
</div>

  );
}
