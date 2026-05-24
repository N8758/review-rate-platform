import { useState } from "react";

import "./SearchBar.css";

function SearchBar({onSearch}){

const [search,setSearch]=useState("");

const [address,setAddress]=useState("");

const [sort,setSort]=useState("");

return(

<div className="search-container">

<input
className="search-input"
type="text"
placeholder="🔍 Search Company"
value={search}
onChange={(e)=>{

setSearch(
e.target.value
);

onSearch(
e.target.value,
address,
sort
);

}}
/>

<input
className="search-input"
type="text"
placeholder="📍 Location (Pune, Mumbai...)"
value={address}
onChange={(e)=>{

setAddress(
e.target.value
);

onSearch(
search,
e.target.value,
sort
);

}}
/>

<select
className="search-select"
value={sort}
onChange={(e)=>{

setSort(
e.target.value
);

onSearch(
search,
address,
e.target.value
);

}}
>

<option value="">

Sort By

</option>

<option value="latest">

Latest

</option>

<option value="highRating">

Highest Rating ⭐

</option>

<option value="lowRating">

Lowest Rating ⭐

</option>

<option value="name">

Name A-Z

</option>

</select>

</div>

)

}

export default SearchBar;