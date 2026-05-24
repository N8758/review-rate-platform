import {
useState
} from "react";

import {
useNavigate,
Link
} from "react-router-dom";

import {
signupUser
} from "../services/authApi";

import "./Signup.css";

function Signup(){

const navigate=
useNavigate();

const [formData,setFormData]=
useState({

name:"",
email:"",
password:""

});

const handleChange=(e)=>{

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
!formData.name.trim()
){

alert(
"Please enter name"
);

return;

}

if(
!formData.email.trim()
){

alert(
"Please enter email"
);

return;

}

const emailRegex=
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
!emailRegex.test(
formData.email
)
){

alert(
"Please enter valid email address"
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

if(
formData.password.length<6
){

alert(
"Password must contain minimum 6 characters"
);

return;

}

try{

await signupUser(
formData
);

alert(
"Signup successful"
);

navigate(
"/login"
);

}
catch(error){

alert(

error.response?.data?.message ||

"Signup failed"

);

}

};

return(

<div className="signup-page">

<div className="signup-card">

<h1>

Create Account

</h1>

<p>

Join Review & Rate 🚀

</p>

<form
onSubmit={
handleSubmit
}
>

<input
type="text"
name="name"
placeholder="Full Name"
value={formData.name}
onChange={handleChange}
autoComplete="off"
/>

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

Signup

</button>

</form>

<div className="login-link">

Already have account?

<Link to="/login">

Login

</Link>

</div>

</div>

</div>

);

}

export default Signup;