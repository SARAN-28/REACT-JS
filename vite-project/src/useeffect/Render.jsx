import { useEffect, useState } from "react"

const Render = () => {
    const [count,setCount]=useState(0)
    const [decount,setDecount]=useState(0)

    useEffect(()=>{
        console.log("Inside Rendering");  
    },[count])

    console.log("Outside Rendering");
    
  return (
    <div>
        <p>{count}</p>
        <p>{decount}</p>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>setDecount(count-1)}>Decrement</button>

    </div>
  )
}

export default Render
