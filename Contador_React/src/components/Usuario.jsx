import { useState } from "react";

function Usuario() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState(18);

  return (
    <div>
      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />
      <p>👋 Olá, {nome}, você tem {idade} anos.</p>
    </div>
  );
}

export default Usuario;