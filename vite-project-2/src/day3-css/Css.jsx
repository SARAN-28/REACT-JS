import './style.css'
const Css = () => {
    // const internal={
    //     color:"white",
    //     fontSize:"20px",
    //     backgroundColor:"red"
    // }
  return (

    // <div>
    //   <h1 style={{backgroundColor:"green",fontSize:"20px",color:"white"}}>This is Inline CSS</h1>
    // </div>

    // <div>
    //     <h1 style={internal}>This is Internal CSS</h1>
    // </div>

    <div>
        <h1 className="external">This is External CSS</h1>
    </div>
  )
}

export default Css
