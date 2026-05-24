import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CompanyCard from "../components/CompanyCard";
import AddCompanyModal from "../components/AddCompanyModal";

import {
getCompanies,
addCompany
}
from "../services/companyApi";

import "./Home.css";

function Home(){

const [companies,setCompanies]=
useState([]);

const loadCompanies=
async()=>{

try{

const res=
await getCompanies();

setCompanies(
res.data.companies || []
);

}
catch(error){

console.log(error);

setCompanies([]);

}

};

useEffect(()=>{

loadCompanies();

},[]);

const handleAddCompany=
async(data)=>{

try{

await addCompany(data);

loadCompanies();

}
catch(error){

console.log(error);

}

};

const searchCompany=
async(
search="",
address="",
sort=""
)=>{

try{

const res=
await getCompanies(

search,
address,
sort

);

setCompanies(

res.data.companies || []

);

}
catch(error){

console.log(error);

setCompanies([]);

}

};

return(

<div className="home-page">

<Navbar/>

<div className="home-container">

<div className="home-header">

<h1>

Find & Review Companies

</h1>

<p>

Discover companies and share your experience

</p>

</div>

<div className="home-top-section">

<SearchBar
onSearch={
searchCompany
}
/>

<AddCompanyModal
addCompany={
handleAddCompany
}
/>

</div>

<div className="company-grid">

{

companies.length>0 ?

companies.map(
(company)=>(

<CompanyCard
key={
company._id
}
company={
company
}
/>

)

)

:

<div className="empty-box">

<h2>

No Companies Found

</h2>

</div>

}

</div>

</div>

</div>

)

}

export default Home;