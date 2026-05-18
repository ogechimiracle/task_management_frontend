'use client'

import { registerApi } from "@/api/auth"
import Link from "next/link"
import { FormEvent, ReactEventHandler, useState, useEffect } from "react"
import { toast } from "react-toastify"


function Create() {

    const [email, setEmail] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    const user = localStorage.getItem("user");

    const Register =async (e:FormEvent)=>{
        e.preventDefault()
        const userData = { name, email, password }
        try {
            setLoading(true)
            const res = await registerApi(userData)
            if(res?.data.status){
                toast.success(res.data.message)
                setName("")
                setEmail("")
                setPassword("")
            }else{
                toast.error(res?.data?.message || "An error occurred during registration.")
            }
        } catch (error) {
            setLoading(false)
            console.error("Error registering user:", error)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        if(user){
          window.location.href = "/dashboard"  
        }
    },[])

    return (
        <div>
            <div className="w-full h-screen flex items-center justify-center px-3 lg:px-0">

                <div className="w-full lg:w-[480px] lg:h-auto rounded-lg border-2 bg-white shadow-sm  ">

                    <div className="py-2 px-4">
                        <p>Create New Account</p>
                    </div>

                    <div className="px-4 py-2">
                        <form onSubmit={Register}>
                            <div>
                                <label htmlFor="">Email</label>
                                <input required type="email" value={email} name="" id="" onChange={(e)=>setEmail(e.target.value)} className="w-full py-3 px-5 rounded-lg border" placeholder="me@email.com" />
                            </div>

                            <div>
                                <label htmlFor="">Full Name</label>
                                <input required type="text" name="" value={name} id="" onChange={(e)=>setName(e.target.value)} className="w-full py-3 px-5 rounded-lg border" placeholder="Hope favour" />
                            </div>

                            <div className="py-3">
                                <label htmlFor="">Password</label>
                                <input required type="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="" id="" className="w-full py-3 px-5 rounded-lg border" placeholder="••••••••" />
                            </div>

                            <div className="py-2">
                                <button disabled={loading} type="submit" className="px-5 py-3 rounded-xl bg-black text-white font-semibold w-full">
                                    <span>{loading ? "Please Wait..."
                                    :"Sign Up"}</span>
                                </button>
                            </div>

                            <div className="mt-4 text-center">
                                <p className="text-center">Already have an account</p>
                                <Link href="/" className="text-red-500">Login</Link>
                            </div>

                            <p className="text-center">Or</p>

                            <button className="px-8 py-3 rounded-lg border-2 border-blue-400 w-full">
                                <span>Continue with Google</span>
                            </button>

                        </form>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Create