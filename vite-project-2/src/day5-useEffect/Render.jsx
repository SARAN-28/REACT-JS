// useEffect and its Types ::
//Without dependencis in useEffect ::
// import { useEffect, useState } from "react"
// const Render = () => {
//     const [count, setCount] = useState(0)
//     const [decount, setDeount] = useState(0)

//     useEffect(() => {
//         console.log("Inside Rendering");
//     })
//     console.log("Outside Rendering");

//     return (
//         <div>
//             <p>{count}</p>
//             <p>{decount}</p>
//             <button onClick={() => setCount(count + 1)}>Increment</button>
//             <button onClick={() => setDeount(decount - 1)}>Decrement</button>
//         </div>
//     )
// }
// export default Render



//Empty dependencis in useEffect ::
// import { useEffect, useState } from "react"
// const Render = () => {
//     const [count, setCount] = useState(0)
//     const [decount, setDeount] = useState(0)

//     useEffect(() => {
//         console.log("Inside Rendering");
//     },[])
//     console.log("Outside Rendering");

//     return (
//         <div>
//             <p>{count}</p>
//             <p>{decount}</p>
//             <button onClick={() => setCount(count + 1)}>Increment</button>
//             <button onClick={() => setDeount(decount - 1)}>Decrement</button>
//         </div>
//     )
// }
// export default Render



//Value-with dependencis in useEffect ::
import { useEffect, useState } from "react"
const Render = () => {
    const [count, setCount] = useState(0)
    const [decount, setDeount] = useState(0)

    useEffect(() => {
        console.log("Inside Rendering");
    }, [count])
    console.log("Outside Rendering");

    return (
        <div>
            <p>{count}</p>
            <p>{decount}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setDeount(decount - 1)}>Decrement</button>
        </div>
    )
}
export default Render
