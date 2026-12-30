
"use client";

import { useState } from "react";

export default function Home() {
  const [panel, setPanel] = useState("Customer");

  const panels = [
    "Customer",
    "Store Owner",
    "Delivery Partner",
    "Admin"
  ];

  return (
    <main style={{
      fontFamily: "Arial",
      padding: "30px 16px",
      maxWidth: "900px",
      margin: "auto"
    }}>
      <h1 style={{color:"#e53935"}}>Buyneu</h1>
      <p>Shop everything. Delivered to you.</p>

      <h2>Welcome to Buyneu</h2>
      <p>India's multi-store shopping platform</p>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"10px",
        margin:"25px 0"
      }}>
        {panels.map(item => (
          <button
            key={item}
            onClick={() => setPanel(item)}
            style={{
              padding:"12px",
              border:0,
              borderRadius:"8px",
              background:panel === item ? "#e53935" : "#eeeeee",
              color:panel === item ? "white" : "#222"
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <section style={{
        background:"#f5f5f5",
        padding:"22px",
        borderRadius:"12px"
      }}>
        <h2>{panel} Panel</h2>
        <p>Buyneu {panel} dashboard</p>
        <p>Real account access and backend integration will be connected next.</p>
      </section>
    </main>
  );
}
