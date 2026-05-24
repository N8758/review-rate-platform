const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

destination:(req,file,cb)=>{

cb(null,"uploads/");

},

filename:(req,file,cb)=>{

const uniqueName=
Date.now()+
"-"+
Math.round(Math.random()*1000000)+
path.extname(file.originalname);

cb(
null,
uniqueName
);

}

});

const fileFilter=(req,file,cb)=>{

const allowedTypes=[

"image/jpeg",
"image/jpg",
"image/png",
"image/webp",
"image/svg+xml"

];

if(
allowedTypes.includes(
file.mimetype
)
){

cb(null,true);

}
else{

cb(
new Error(
"Only image files allowed"
),
false
);

}

};

const upload=multer({

storage:storage,

fileFilter:fileFilter,

limits:{
fileSize:5*1024*1024
}

});

module.exports=upload;