const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:[true,"Name required"],
        trim:true
    },

    email:{
        type:String,
        required:[true,"Email required"],
        unique:true,
        trim:true,
        lowercase:true
    },

    password:{
        type:String,
        required:[true,"Password required"],
        minlength:[6,"Password minimum 6 characters"]
    }

},
{
    timestamps:true
}
);

module.exports = mongoose.model(
    "User",
    userSchema
);