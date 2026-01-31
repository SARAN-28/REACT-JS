import Context from "../day6-global-context/Context"
import Child1 from "./Child1"

const Parent = () => {

    const Name = "Saran"
    const Address = "Namakkal"


    return (
        <div>
            <Context.Provider value={{Name,Address}}>
                <Child1 />
            </Context.Provider>
        </div>
    )
}

export default Parent
