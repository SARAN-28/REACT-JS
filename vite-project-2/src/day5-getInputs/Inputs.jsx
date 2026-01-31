// get Input value from User with useState ::
import { useState } from "react"
const Inputs = () => {
    const[username,setUsername]=useState()
    console.log(username);
    
  return (
    <div>
      <input type="text" onChange={(e)=>setUsername(e.target.value)} />
    </div>
  )
}
export default Inputs
