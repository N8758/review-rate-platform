const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    address:{
        type:String,
        required:true
    },

    foundedOn:{
        type:Date,
        required:true
    },

    logo:{
        type:String,
        default:""
    },

    description:{
        type:String,
        default:""
    }

},
{
    timestamps:true
}
);

module.exports = mongoose.model(
    "Company",
    companySchema
);