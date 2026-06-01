'use client'

import { resetPass } from "@/api/auth";
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import { toast } from "react-toastify";



function ResetPassword() {
    const params = useSearchParams();
    const router = useRouter();
    const email = params.get("email");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try{
            if(password !== confirmPassword){
                return toast.error("Passwords do not match")
            }else{
                if(email){
                    const data = { email, password }
                    const res = await resetPass(data)
                    if(res?.data?.status){
                        toast.success(res.data.message)
                        setPassword("")
                        setConfirmPassword("")
                        router.push("/")
                    }
                }
            }
        }catch(error:any){
            toast.error(error?.response?.data?.message || "An error occurred while resetting the password")
        }finally{
            setLoading(false)
        }
    }

    return (
        <div className="h-screen bg-teal-50 shadow-lg w-full justify-center flex items-center">
            <div className="bg-white w-full h-full lg:w-[480px] lg:h-[470px] rounded-lg grid place-content-center">


                <div className="text-start px-2 py-2">

                    <div className="mb-5">
                        <button className="text-gray-500 text-sm">
                            <Link href="">
                                <p className="text-gray-500 flex items-center"><span><IoChevronBackOutline /></span> Back</p>
                            </Link>
                        </button>
                    </div>

                    <div>
                        <h1 className="font-bold text-xl">Reset password</h1>
                        <p className="text-gray-400 text-sm">Password requires a minimum of 8 characters and contains</p>
                        <p className="text-gray-400 text-sm">an uppercase, lowercase , numbers and symbols.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                    <div className="mt-3">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} name="password" placeholder="Password" className="bg-teal-100 border border-teal-100 w-full px-4 py-2 rounded-lg outline-none requred" required />
                    </div>

                    <div className="mt-3">
                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} name="password1" placeholder="Confirm Password" className="bg-teal-100 border border-teal-100 w-full px-4 py-2 rounded-lg outline-none" required />
                    </div>

                    <div className="mt-5">
                        <button disabled={loading} type="submit" className="bg-teal-800 w-full px-3 text-center py-2 text-white rounded-lg hover:bg-white hover:border-1 hover:border-teal-800 hover:text-teal-500">
                            {loading ? "Resetting..." : "Reset Password"}
                        </button>
                    </div>
                    </form>

                </div>

            </div>
        </div>
    )
}

export default ResetPassword