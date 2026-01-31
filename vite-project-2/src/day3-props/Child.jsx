
// const Child = (props) => {
//     return (
//         <div>
//             <p>{props.username}</p>
//             <p>{props.useradd}</p>
//         </div>
//     )
// }
// export default Child



const Child = ({username,useradd}) => {
  return (
    <div>
      <p>{username}</p>
      <p>{useradd}</p>
    </div>
  )
}
export default Child
