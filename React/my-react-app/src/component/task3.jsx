import { useState } from "react";

function Deletefn() {
  const [NameList, setList] = useState([
    { id: 11, name: "Uday", age: 25 },
    { id: 22, name: "kiran", age: 65 },
    { id: 33, name: "adarsh", age: 25 },
    { id: 44, name: "shivraj", age: 74 },
    { id: 55, name: "virat", age: 75 }
  ]);

  function handleDeleteButton(id) {
    const filteredList = NameList.filter((s) => s.id !== id);
    setList(filteredList);
  }

  return (
    <div>
      <h2>Name List</h2>
      <table border="3" cellPadding="20" cellSpacing="5">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {NameList.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>
                <button onClick={() => handleDeleteButton(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Deletefn;
