import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button'

function BasicExample() {
    const students=[
        {id:111,name:"ajay",city:"mangalore"},
        {id:112,name:"hello",city:"China"},
        {id:113,name:"Ram",city:"bangalore"},

    ] 
    function handleDeleteButton(){
        alert("key pressed")
    }
  return (
    <div>
        <h2>Student List</h2>
    <Table striped bordered hover variant="dark">
<thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((s)=>(
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.city}</td>
                                <td><Button variant="danger" size="em"
                                onClick={()=>handleDeleteButton(s.id)}>Delete</Button></td>
                            </tr>
                        ))
                    }
                </tbody>
    </Table>
    </div>
  );
}

export default BasicExample;