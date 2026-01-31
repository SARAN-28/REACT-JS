// const Counter = () => {
//     let a=0
//     function increment(){
//         document.getElementById('count').textContent=a++
//     }
//     function decrement(){
//         if(a>=0)
//         document.getElementById('count').textContent=a--
//     }
//   return (
//     <div>
//       <div id="count">0</div>
//       <button onClick={()=>increment()}>Increment</button>
//       <button onClick={()=>decrement()}>Decrement</button>
//     </div>
//   )
// }
// export default Counter



// import { useState } from "react"
// const Counter = () => {
//     const [count, setCount] = useState(0)
//     function increment() {
//         setCount(count + 1)
//     }
//     function decrement() {
//         setCount(count - 1)
//     }
//     return (
//         <div>
//             <p>{count}</p>
//             <button onClick={increment}>Increment</button>
//             <button onClick={decrement}>Decrement</button>
//         </div>
//     )
// }
// export default Counter



// import { useState } from "react"
// const Counter = () => {
//     const [count, setCount] = useState(0)
//     function increment(){
//         setCount(p=>p+1)
//     }
//     function decrement(){
//         setCount(p=>p-1)
//     }
//     return (
//         <div>
//             <p>{count}</p>
//             <button onClick={increment}>Increment</button>
//             <button onClick={decrement}>Decrement</button>
//         </div>
//     )
// }
// export default Counter



// import { useState } from "react"
// const Counter = () => {
//     const [count, setCount] = useState(0)
//     return (
//         <div>
//             <p>{count}</p>
//             <button onClick={(() => setCount(count + 1))}>Increment</button>
//             <button onClick={(() => setCount(count - 1))}>Decrement</button>
//         </div>
//     )
// }
// export default Counter

