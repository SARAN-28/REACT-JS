import { useState } from "react"

const Input = () => {

    const [username,setUsername]=useState(null)
    console.log(username);
    
  return (
    <div>
      <input type="text" onChange={(e)=>setUsername(e.target.value)}></input>
    </div>
  )
}

export default Input