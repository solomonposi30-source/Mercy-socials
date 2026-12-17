
"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      fontFamily: "Arial",
      padding: "30px"
    }}>
      <h1 style={{color: "#a78bfa"}}>
        Mercy Socials
      </h1>

      <h2>Your World. Your Videos.</h2>

      <p>
        Connect with friends, share your moments,
        and discover amazing creators.
      </p>

      <div style={{marginTop: "35px"}}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "8px",
            width: "100%",
            maxWidth: "350px"
          }}
        />

        <br /><br />

        <button
          onClick={() => alert("Welcome to Mercy Socials!")}
          style={{
            padding: "15px 25px",
            background: "#8b5cf6",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Get Started
        </button>
      </div>

      <p style={{marginTop: "60px", color: "#999"}}>
        © 2026 Mercy Socials
      </p>
    </main>
  );
}
