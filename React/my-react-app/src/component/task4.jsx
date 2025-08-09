import { useState } from "react";

function NameList1() {
  const [names, setNames] = useState([
    { id: 11, name: "Uday" },
    { id: 22, name: "Kiran" },
    { id: 33, name: "Adarsh" },
    { id: 44, name: "Shivraj" },
    { id: 55, name: "Virat" }
  ]);
  const [inputName, setInputName] = useState("");

  function add() {
    if (inputName.trim() === "") return;

    const newEntry = { id: Date.now(), name: inputName };
    setNames([...names, newEntry]);
    setInputName("");
  }

  return (
    <div>
      <h2>Student list</h2>
      <ul>
        {names.map((n) => (
          <li key={n.id}>Name: {n.name}</li>
        ))}
      </ul>
      <input type="text" placeholder="Enter your name" value={inputName} onChange={(e) => setInputName(e.target.value)}
      />
      <button onClick={add}>Add user</button>
    </div>
  );
}

export default NameList1;
