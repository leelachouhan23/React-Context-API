import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);

    function increment(){
        setCount((prev) => prev + 1)
    }
    function decrement(){
       setCount((prev) => prev > 0 ? prev-1 : prev)
        
    }
    function update(){
        setCount((prev) => prev + 3)
    }
    function Reset(){
        setCount(0);
    }
return(
    <div>
        <h1>Counter 1</h1>
        <h1>{count}</h1>
        <div style={{display:"flex", gap:"20px"}}>  
            <button onClick={decrement}>-</button>
            <button onClick={increment}>+1</button>
            <button onClick={update}>3+(updater)</button>
            <button onClick={Reset}>Reset</button>
        </div>
    </div>
)
}
export default Counter