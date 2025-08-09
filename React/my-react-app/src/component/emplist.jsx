import EmployeeCard from "./empCard"
function EmployeeList(){
    const employees=[
        {id:111,name:"ajay",city:"mangalore"},
        {id:112,name:"hello",city:"China"},
        {id:113,name:"Ram",city:"bangalore"},
    ]
    
    return(
        <div>
           <h2>Employee List:</h2>
{
             employees.map((employee)=>
                <EmployeeCard key={employee.id} name={employee.name} city={employee.city}/>
             )
}   
     </div>
    )
}
export default EmployeeList