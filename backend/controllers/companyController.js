const Company = require("../models/Company");

const addCompany = async (req, res) => {

try{

const {
name,
address,
foundedOn,
description
}=req.body;

if(!name || !name.trim()){

return res.status(400).json({

success:false,
message:"Company name required"

});

}

if(!address || address.trim().length < 15){

return res.status(400).json({

success:false,
message:"Please enter full address " 

});

}

if(description && description.length>300){

return res.status(400).json({

success:false,
message:"Description maximum 300 characters only"

});

}

if(!foundedOn){

return res.status(400).json({

success:false,
message:"Please select founded date"

});

}

if(!req.file && !req.body.logo){

return res.status(400).json({

success:false,
message:"Please add logo URL or upload logo"

});

}

const logo=req.file
? `/uploads/${req.file.filename}`
: req.body.logo;

const company=
await Company.create({

name,
address,
foundedOn,
logo,
description

});

res.status(201).json({

success:true,
message:"Company Added Successfully",
company

});

}
catch(error){

res.status(500).json({

success:false,
message:error.message

});

}

};

const getCompanies=async(req,res)=>{

try{

const search=
req.query.search || "";

const address=
req.query.address || "";

const sort=
req.query.sort || "latest";

const companies=
await Company.aggregate([

{

$match:{

name:{

$regex:search,
$options:"i"

},

address:{

$regex:address,
$options:"i"

}

}

},

{

$lookup:{

from:"reviews",
localField:"_id",
foreignField:"companyId",
as:"reviews"

}

},

{

$addFields:{

averageRating:{

$ifNull:[

{

$round:[

{

$avg:"$reviews.rating"

},
1

]

},
0

]

},

totalReviews:{

$size:"$reviews"

}

}

},

{

$sort:{

...(sort==="name" && {
name:1
}),

...(sort==="latest" && {
createdAt:-1
}),

...(sort==="highRating" && {
averageRating:-1
}),

...(sort==="lowRating" && {
averageRating:1
})

}

}

]);

res.status(200).json({

success:true,
companies

});

}
catch(error){

res.status(500).json({

success:false,
message:error.message

});

}

};

const getSingleCompany=async(req,res)=>{

try{

const company=
await Company.findById(
req.params.id
);

if(!company){

return res.status(404).json({

success:false,
message:"Company Not Found"

});

}

res.status(200).json({

success:true,
company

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

addCompany,
getCompanies,
getSingleCompany

};