import { useState } from "react"
import "./style.css"
<style className="css"></style>

const CssEg = () => {
    const para={
        color:"green",
        fontSize:"30px",
        backgroundColor:"black"
    }

    const [count,setCount]=useState(0)

  return (
    <div>
      <h1 style={{backgroundColor:"red",fontSize:"20px",color:"white"}}>Inline CSS</h1>

      <p style={para}>Internal CSS</p>

      <p className="parastyle">External CSS</p>

      <h1 className="text">Good Morning</h1>

      <p>{count}</p>

      <button onClick={(()=>setCount(count+1))}>Increment</button>
      <button onClick={(()=>setCount(count-1))}>Decrement</button>
    </div>
  )
}

export default CssEg
