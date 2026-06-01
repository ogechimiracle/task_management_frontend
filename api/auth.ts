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

export const sendCode = async (to:string)=>{
    const res = await axios.post("http://localhost:5000/api/auth/sendotp",{to})
    return res
}

export const verifyCode = async (data:any)=>{
    const res = await axios.post("http://localhost:5000/api/auth/verifyotp", data)
    return res
}

export const resetPass = async (data: any) => {
    const res = await axios.post("http://localhost:5000/api/auth/resetpassword", data)
    return res
}