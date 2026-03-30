import { useState } from "react";

function ListaTarefas() {
   const [tarefas, setTarefas] = useState(['Estudar React']);

   const [novaTarefa, setNovaTarefa] = useState("");

   const adicionarTarefa = () => {
    if (novaTarefa.trim() === "") return;

    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa("");
   };

   return (
    <div>
        <h2> Minhas Tarefas</h2>
        <input 
        type="text"
        placeholder="Digite a tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button onClick={adicionarTarefa}>Adicioar</button>
        <ul>
            {tarefas.map((tarefas, index) => (
                <li key = {index}>{tarefas}</li>
            ))}
        </ul>
    </div>
   )
}

export default ListaTarefas;