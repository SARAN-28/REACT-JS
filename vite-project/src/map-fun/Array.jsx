import { useState } from "react"

//Objects in Array using useState with map function:
// const Array = () => {
//     const[data,setData]=useState([
//         {name:"Saran",age:22,dept:"mca",address:"Namakkal"},
//         {name:"Saran",age:22,dept:"mca",address:"Namakkal"},
//         {name:"Saran",age:22,dept:"mca",address:"Namakkal"},
//         {name:"Saran",age:22,dept:"mca",address:"Namakkal"},
//     ])
//   return (
//     <div>
//       {data.map((value,index)=>(
//         <div key={index}>
//             <p>{value.name}</p>
//             <p>{value.age}</p>
//             <p>{value.dept}</p>
//             <p>{value.address}</p>
//         </div>
//       ))}
//     </div>
//   )
// }

//Objects using useState:
// const Array = () => {
//     const [data, setdata] = useState(
//         { name: "saran", age: 22, address: "namakkal" })
//     return (
//         <div>
//             {<div>
//                 <p>{data.name}</p>
//                 <p>{data.age}</p>
//                 <p>{data.address}</p>
//             </div>}
//         </div>
//     )
// }

//Null values using useState:
// const Array = () => {
//     const[data,setData]=useState(null)
//   return (
//     <div>
//       <p>{data}</p>
//     </div>
//   )
// }

//Boolean using useState
const Array = () => {
    const[isdata,setIsData]=useState(true)
    if(isdata){
        return(
            <div>
                <p>Hello World!</p>
            </div>
        )
    }
  return (
    <div></div>
  )
}

export default Array
