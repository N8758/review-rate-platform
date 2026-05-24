import axios from "axios";

const API=axios.create({

baseURL:
import.meta.env.VITE_API_URL

});

export const signupUser=(data)=>

API.post(
"/auth/signup",
data
);

export const loginUser=(data)=>

API.post(
"/auth/login",
data
);