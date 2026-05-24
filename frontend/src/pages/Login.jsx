import {
useState,
useContext
} from "react";

import {
useNavigate,
Link
} from "react-router-dom";

import {
loginUser
} from "../services/authApi";

import {
AuthContext
} from "../context/AuthContext";

import "./Login.css";

function Login(){

const navigate=
useNavigate();

const {login}=
useContext(
AuthContext
);

const [formData,setFormData]=
useState({

email:"",
password:""

});

const handleChange=
(e)=>{

setFormData({

...formData,
[e.target.name]:
e.target.value

});

};

const handleSubmit=
async(e)=>{

e.preventDefault();

if(
!formData.email.trim()
){

alert(
"Please enter email"
);

return;

}

if(
!formData.password.trim()
){

alert(
"Please enter password"
);

return;

}

try{

const res=
await loginUser(
formData
);

localStorage.setItem(

"token",
res.data.token

);

login(
res.data.user
);

alert(
"Login successful"
);

navigate("/");

}
catch(error){

alert(

error.response?.data
?.message ||

"Login failed"

);

}

};

return(

<div className="login-page">

<div className="login-card">

<h1>

Login

</h1>

<p>

Welcome back 👋

</p>

<form
onSubmit={handleSubmit}
autoComplete="off"
>

<input
type="email"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
autoComplete="off"
/>

<input
type="password"
name="password"
placeholder="Password"
value={formData.password}
onChange={handleChange}
autoComplete="new-password"
/>

<button
type="submit"
>

Login

</button>

</form>

<div className="signup-link">

Don't have account?

<Link to="/signup">

Signup

</Link>

</div>

</div>

</div>

);

}

export default Login;