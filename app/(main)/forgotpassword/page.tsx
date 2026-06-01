'use client'

import { IoIosArrowBack } from "react-icons/io";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { sendCode } from "@/api/auth";
import { toast } from "react-toastify";



function ForgotPasswordPage() {
    const router = useRouter();

    const handleBack = ()=>{
        router.back();
    }

    const [email, setEmail]= useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if(!email) return toast.error("Please enter your email or phone number")

        setLoading(true)

        try {
           const res = await sendCode(email)
           if(res?.data?.status){
            toast.success(res.data.message)
            router.push("/verify?to=" + email)

           }
           else{
            toast.error(res?.data?.message || "An error occurred while sending the code")
           } 
        } catch (error:any) {
            console.log(error)   
        }finally{
            setLoading(false)
        }

    }


    return (
        <div className="w-full h-screen flex items-center justify-center px-4 lg:px-0 bg-teal-50">
            <div className="w-full lg:w-[480px] h-auto lg:h-[470px] rounded-xl bg-white shadow-lg">
                    <button onClick={handleBack} className="p-4 flex items-center gap-2">
                        <IoIosArrowBack /><span>Back</span>
                    </button>
                <div className="p-12">
                    <h1 className="font-bold text-xl py-2">Forgot Password</h1>
                    <p className="text-sm text-gray-600">Enter the email or number associated with your account, and we'll email a verification code to reset your password</p>
                    <form onSubmit={handleSubmit}>
                        <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email / phone number" className="w-full mt-3 py-2 px-5 rounded-md border-2 border-teal-900 bg-teal-50" />
                        <button type="submit" disabled={loading} className="px-5 py-3 rounded-md bg-teal-800 text-white w-full mt-4 disabled:bg-gray-400">
                            {loading ? "Sending..." : "Continue"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ForgotPasswordPage;