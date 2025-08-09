import useCounter from "./useCounter";

function SecondCounter(){
    const{count,increment,decrement,reset}=useCounter(15);

    return(
        <div>
            <h1>second Counter</h1>
            <h2>Count:{count}</h2>
            <button onclick={increment}>increment</button>
            <button onclick={decrement}>decrement</button>
            <button onclick={reset}>reset</button>
        </div>
    )
}
export default SecondCounter