function SecondList(){
    const students=[
        {id:111,name:"ajay",city:"mangalore"},
        {id:112,name:"hello",city:"China"},
        {id:113,name:"Ram",city:"bangalore"},

    ]
    return(
        <div>
            <h2>Studeny list</h2>
            {
        students.map((student)=>
        <p key={student.id}>Name:{student.name}  city:{student.city}</p>)}
        </div>
    )
    }
    export default SecondList;
