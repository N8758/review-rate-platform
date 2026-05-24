const calculateAverage=
(reviews)=>{

if(
reviews.length===0
)
return 0;

const total=
reviews.reduce(
(sum,item)=>
sum+
item.rating,
0
);

return (
total/
reviews.length
).toFixed(1);

};

export default
calculateAverage;