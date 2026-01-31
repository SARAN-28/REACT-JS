//Object in Array using useStare with Map function ::
// import { useState } from "react"
// const Map = () => {
//   const [data,setData]=useState([
//     {Name:"Saran",Age:22,Dept:"MCA",Address:"Namakkal"},
//     {Name:"Saran",Age:22,Dept:"MCA",Address:"Namakkal"},
//     {Name:"Saran",Age:22,Dept:"MCA",Address:"Namakkal"}
//   ])
//   return (
//     <div>
//       {data.map((value,index)=>(
//         <div key={index}>
//           <p>{value.Name}</p>
//           <p>{value.Dept}</p>
//           <p>{value.Address}</p>
//         </div>
//       ))}
//     </div>
//   )
// }
// export default Map



//Object using useState ::
// import { useState } from "react"
// const Map = () => {
//   const [data, setData] = useState(
//     { Name: "Saran", Age: 22, Dept: "MCA", Address: "Namakkal" },
//     { Name: "Saran", Age: 22, Dept: "MCA", Address: "Namakkal" },
//     { Name: "Saran", Age: 22, Dept: "MCA", Address: "Namakkal" }
//   )
//   return (
//     <div>
//       <p>{data.Name}</p>
//       <p>{data.Age}</p>
//       <p>{data.Address}</p>
//     </div>
//   )
// }
// export default Map



// Null values using Map function ::
// import { useState } from "react"
// const Map = () => {
//   const [data,setData]=useState(null)
//   return (
//     <div>
//       <p>{data}</p>
//     </div>
//   )
// }
// export default Map



// Boolean using Map function ::
import { useState } from "react"
const Map = () => {
  const [isdata,setIsdata]=useState(true)
  if(isdata)
  return (
    <div>
      <p>Hello World!</p>
    </div>
  )
}
export default Map


