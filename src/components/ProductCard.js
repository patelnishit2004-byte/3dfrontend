// src/components/ProductCard.js
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const ProductCard = ({ product }) => {
  const [show3D, setShow3D] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "16px",
        textAlign: "center",
        width: "250px",
      }}
    >
      {/* Toggle between 2D Image and 3D View */}
      {show3D ? (
        <Canvas style={{ width: "200px", height: "200px" }}>
          <ambientLight />
          <mesh rotation={[0.5, 0.5, 0]}>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color="orange" />
          </mesh>
          <OrbitControls />
        </Canvas>
      ) : (
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "200px", borderRadius: "8px" }}
        />
      )}

      {/* Product Info */}
      <h3>{product.name}</h3>
      <p>${product.price}</p>

      {/* Toggle Button */}
      <button
        onClick={() => setShow3D(!show3D)}
        style={{
          marginTop: "10px",
          padding: "6px 12px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {show3D ? "Show 2D" : "Show 3D"}
      </button>
    </div>
  );
};

export default ProductCard;
