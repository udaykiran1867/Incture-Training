

function Data(){
    let userName: string ="Virat"
    let age: number=30
    let isActive: boolean=true
    const course:string[]=["React","Angular","Vue"]
    
    return (
        <div>
          <h2>User Profile :</h2>
          <p>Name:{userName}</p>
          <p>Age:{age}</p>
          <p>IsActive:{isActive ? "yes":"no"}</p>
          <p>course:{course}</p>
        </div>
    )
}
export default Data