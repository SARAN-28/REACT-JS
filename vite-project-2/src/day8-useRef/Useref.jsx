import React, { useRef } from "react";

const Useref = () => {
   const fileRef = useRef(null);

  const handleFileOpen = () => {
    fileRef.current.click();
  };

  return (
    <div>
      <button onClick={handleFileOpen}>Open file</button>

      <input type="file" ref={fileRef} style={{ display: "none" }}/>
    </div>
  );
};

export default Useref



