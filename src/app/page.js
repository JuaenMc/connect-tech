"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const fullText = "C onecte seu futuro profissional";
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setText((prevText) => prevText + fullText.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 120); // Ajuste a velocidade de digitação aqui (em milissegundos)

    return () => clearInterval(typingInterval);
  }, []); // O array vazio garante que o efeito rode apenas uma vez

  return (
    <div className="retro-container my-5">
      <h1 className="retro-text pixel-font">
        {text}<span className="blinking-cursor">_</span>
      </h1>
    </div>
  );
}
