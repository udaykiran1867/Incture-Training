
interface MyProps{
    name:string 
}
const PropComp:React.FC<MyProps>=({ name })=>{
    return(
        <div>
            <h2>propcomp in the typescript</h2>
            <p>Name:{name}</p>
        </div>
    )
}
export default PropComp