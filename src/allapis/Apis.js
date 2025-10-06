import axios from "axios";

const base_url='https://localhost:3000/users';

export const registerapi=async(data)=>{
    return await axios.post(`${base_url}`,data)
}

