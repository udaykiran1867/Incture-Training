import { useState } from "react"

function CourseList(){
const[Course,setCourse]=useState([
    
        {id:100,name:"java"},
        {id:200,name:"React"}
    
])   
const handleDeleteButton=(id)=>{
    const newCourse=Course.filter((c)=>c.id!==id)
    setCourse(newCourse)

} 
    return(
        <div>
               <h2>Courses List:</h2>
               {
                Course.map((c)=>(
                    <div key={c.id}>{c.name}
                    <button onClick={()=>handleDeleteButton(c.id)}>Delete</button>
                    </div>
                ))
               }
        </div>
    )
}
export default CourseList