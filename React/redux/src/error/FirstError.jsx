
function FirstError(props){
    // try{
         throw new error("something broken")
    // }
    // catch(error){
    //     return <p>Some error occured in the component</p>
    // }
    return(
        <div>
            <h3>{props.name}</h3>
        </div>
    )
}
export default FirstError