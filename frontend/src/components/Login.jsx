import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
const navigate = useNavigate();

const [user, setUser] = useState({
email: "",
password: "",
});

const handleChange = (e) => {
setUser({
...user,
[e.target.name]: e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();

```
try {
  const res = await axios.post(
    "http://localhost:5000/api/users/login",
    user
  );

  alert(res.data.message);

  navigate("/home");
} catch (err) {
  console.log(err);
  alert("Login Failed");
}
```

};

return (
<div
style={{
maxWidth: "400px",
margin: "100px auto",
padding: "30px",
borderRadius: "10px",
boxShadow: "0 0 10px rgba(0,0,0,0.2)",
}}
>
<h1 style={{ textAlign: "center" }}>Login</h1>


  <form onSubmit={handleSubmit}>
    <input
      type="email"
      name="email"
      placeholder="Enter Email"
      value={user.email}
      onChange={handleChange}
      style={{ width: "100%", padding: "10px" }}
    />

    <br /><br />

    <input
      type="password"
      name="password"
      placeholder="Enter Password"
      value={user.password}
      onChange={handleChange}
      style={{ width: "100%", padding: "10px" }}
    />

    <br /><br />

    <button
      type="submit"
      style={{
        width: "100%",
        padding: "10px",
        cursor: "pointer",
      }}
    >
      Login
    </button>
  </form>
</div>


);
}

export default Login;
