import { useState } from "react";

function Contador() {
    const [contador, setContador] = useState(0);

    return (
        <div>
            <h2> Contador: {contador}</h2>
            <button onClick={() => setContador(contador + 1)}>incrementar</button>
            <button onClick={() => setContador(contador + 1)}>incrementar</button>
            <button onClick={() => setContador(0)}>resetar</button>
        </div>
    )
}

export default Contador;