import axios from "axios";

const API=
axios.create({

baseURL:
import.meta.env
.VITE_API_URL

});

export const
getCompanies=(

search="",
address="",
sort=""

)=>

API.get(

`/company?search=${search}&address=${address}&sort=${sort}`

);

export const
addCompany=
(data)=>

API.post(

"/company",
data

);

export const
getSingleCompany=
(id)=>

API.get(

`/company/${id}`

);