import Child from "./Child";

const Parent = () => {
    const name="Saran";
    const address="Namakkal";

  return (
    <div>
      <Child username={name} useradd={address}/>
    </div>
  )
}

export default Parent
