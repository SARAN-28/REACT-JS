import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState({ name: "", pass: "" });
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!data.name || !data.pass) {
      console.log("Credentials needed");
      return;
    }

    if (data.pass.length !== 8) {
      console.log("Invalid password");
      return;
    }

    navigate("/");
  };

  return (
    <div>
      <label>Username</label>
      <input
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <br />

      <label>Password</label>
      <input
        type="password"
        value={data.pass}
        onChange={(e) => setData({ ...data, pass: e.target.value })}
      />

      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
