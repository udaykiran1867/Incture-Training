// import { useState } from "react";
// function Counter() {
//   const [count, setCount] = useState(0);
//   function updateData() {
//     setCount(count + 1);
//   }
//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={updateData}>Update Data</button>
//     </div>
//   );
// }
// export default Counter;



//  import { useState } from "react";          //most precised way to write the above component
// function Counter() {
//   const [count, setCount] = useState(0);
//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={()=>setCount(count+1)}>Update Data</button>
//     </div>
//   );
// }

// export default Counter;

// import { useState } from "react";

// function Store() {
//   const [isFirstMsg, setIsFirstMsg] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setIsFirstMsg(!isFirstMsg)}>
//         {isFirstMsg?"Show 2nd paragraph":"show 1 ist paragraph"}
//       </button>
//       <p>{isFirstMsg ? "hello this is hello world" : "This is  Uday"}</p>
//     </div>
//   );
// }

// export default Store;
// import { useState } from "react";

// function Counter({ label }) {
//   const [count, setCount] = useState(Number(label));

//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => count > 0 && setCount(count - 1)}>Decrement</button>
//       <button onClick={() => setCount(Number(label))}>Reset</button>
//     </div>
//   );
// }

// export default Counter;

let s = "abcabcbb";
function Counter(s) {
    let n = s.length;
    let maxLen = 0;

    for (let i = 0; i < n; i++) {
        let seen = new Set();
        let currentLen = 0;
        for (let j = i; j < n; j++) {
        if (seen.has(s[j])) {
           break; 
            } else {
                seen.add(s[j]);
                currentLen++;
                maxLen = Math.max(maxLen, currentLen);
            }
        }
    }

    return maxLen;
}
export default Counter


