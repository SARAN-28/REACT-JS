
import Context from '../global-context/Context'
import Child1 from './Child1'

const Parent = () => {
    const name="Saran"
    const address="Namakkal"
  return (
    <div>
        <Context.Provider value={{name,address}}>
      <Child1/>
      </Context.Provider>
    </div>
  )
}

export default Parent
