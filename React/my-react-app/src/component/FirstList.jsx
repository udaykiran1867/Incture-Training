function FirstList(){
    const city=["Mangalore","Mysore","Raichur","mumbai","coorg"]
    return(
        <div>
        <h2>City List:</h2>{
            city.map((c_name,c_index)=>
            <p key={c_index}>{c_name}</p>)
        }
        </div>
    )
}
export default FirstList;