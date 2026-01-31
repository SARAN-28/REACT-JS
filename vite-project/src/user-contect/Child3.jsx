import React, { useContext } from 'react'
import Context from '../global-context/Context'

const Child3 = () => {
    const {name,address}=useContext(Context)
  return (
    <div>
      <p>{name}</p>
      <p>{address}</p>
    </div>
  )
}

export default Child3
