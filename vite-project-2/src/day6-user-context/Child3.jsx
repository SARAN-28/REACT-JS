import { useContext } from "react"
import Context from "../day6-global-context/Context"

const Child3 = () => {
    const {Name,Address}=useContext(Context)
  return (
    <div>
      <p>
        {Name}
        {Address}
      </p>
    </div>
  )
}

export default Child3
