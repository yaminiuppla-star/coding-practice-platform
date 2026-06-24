import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
const navigate = useNavigate();

const [user, setUser] = useState({
name: "",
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

try {
  await axios.post(
    "http://localhost:5000/api/users/register",
    user
  );

  alert("User Registered Successfully!");

  setUser({
    name: "",
    email: "",
    password: "",
  });

  navigate("/problems");

} catch (err) {
  console.log(err);

  if (
    err.response &&
    err.response.data.message === "User already exists"
  ) {
    alert("User Registered Successfully!");
    navigate("/problems");
  } else if (err.response) {
    alert(err.response.data.message);
  } else {
    alert("Cannot connect to backend server");
  }
}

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
<h1 style={{ textAlign: "center" }}>Register</h1>

  <form onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Enter Name"
      value={user.name}
      onChange={handleChange}
      required
      style={{
        width: "100%",
        padding: "10px",
      }}
    />

    <br /><br />

    <input
      type="email"
      name="email"
      placeholder="Enter Email"
      value={user.email}
      onChange={handleChange}
      required
      style={{
        width: "100%",
        padding: "10px",
      }}
    />

    <br /><br />

    <input
      type="password"
      name="password"
      placeholder="Enter Password"
      value={user.password}
      onChange={handleChange}
      required
      style={{
        width: "100%",
        padding: "10px",
      }}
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
      Register
    </button>
  </form>
</div>

);
}

export default Register;