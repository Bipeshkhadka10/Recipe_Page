import axios from "axios";

const api = axios.create({
    baseURL:"https://recipe-page-uas2.onrender.com",
    withCredentials:true,
    headers:{
        "Content-Type":"application/json"
    }
})


export default api;