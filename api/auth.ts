import axios from "axios"
export const registerApi = async (data:any)=>{
    try {
       const res = await axios.post("http://localhost:5000/api/auth/create",data)
        return res;
    } catch (error) {
        console.error("Error registering user:", error);
    }
}

export const loginApi = async (data:any)=>{
    const res = await axios.post("http://localhost:5000/api/auth/login",data)
    return res;
}