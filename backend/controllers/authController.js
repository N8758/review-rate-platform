const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const signup = async (req,res)=>{

try{

const {
name,
email,
password
}=req.body;



if(
!name ||
!email ||
!password
){

return res.status(400).json({

success:false,
message:"All fields required"

});

}

const emailRegex=
/^[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook|hotmail)\.com$/i;

if(
!emailRegex.test(email)
){

return res.status(400).json({

success:false,
message:"Please enter a valid email address (Example: nilesh@gmail.com) "

});

}

if(password.length<6){

return res.status(400).json({

success:false,
message:"Password minimum 6 characters"

});

}

const userExists=
await User.findOne({

email:email.toLowerCase()

});

if(userExists){

return res.status(400).json({

success:false,
message:"Your email already exists"

});

}

const hashedPassword=
await bcrypt.hash(
password,
10
);

const user=
await User.create({

name,
email:email.toLowerCase(),
password:hashedPassword

});

const token=
jwt.sign(

{
id:user._id
},

process.env.JWT_SECRET,

{
expiresIn:"7d"
}

);

res.status(201).json({

success:true,
message:"Signup Successful",
token,

user:{

id:user._id,
name:user.name,
email:user.email

}

});

}
catch(error){

res.status(500).json({

success:false,
message:error.message

});

}

};

const login=async(req,res)=>{

try{

const {
email,
password
}=req.body;

if(
!email ||
!password
){

return res.status(400).json({

success:false,
message:"Email and password required"

});

}

const user=
await User.findOne({

email:email.toLowerCase()

});

if(!user){

return res.status(400).json({

success:false,
message:"Invalid Email or Password"

});

}

const isMatch=
await bcrypt.compare(
password,
user.password
);

if(!isMatch){

return res.status(400).json({

success:false,
message:"Invalid Email or Password"

});

}

const token=
jwt.sign(

{
id:user._id
},

process.env.JWT_SECRET,

{
expiresIn:"7d"
}

);

res.status(200).json({

success:true,
message:"Login Successful",
token,

user:{

id:user._id,
name:user.name,
email:user.email

}

});

}
catch(error){

res.status(500).json({

success:false,
message:error.message

});

}

};

module.exports={

signup,
login

};