function NameList(){
    const names=[
        {id:11, name: "Uday"},
        {id:22, name: "kiran"},
        {id:33, name: "adarsh"},
        {id:44, name: "shivraj"},
        {id:55, name: "virat"}]
    return(
        <div>
             <h2>Student list</h2>{
             names.map((n)=>
        <ul key={n.id}>
            <li>Name:{n.name}  </li>
                </ul>)}
        </div>
    )
}
export default NameList