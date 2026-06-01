'use client'
import { loginApi } from "@/api/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";



export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")

  const user:any = localStorage.getItem("user")||null;

  const login = async (e:React.FormEvent)=>{
    e.preventDefault()
    const data = { email, password }
    try {
      const res = await loginApi(data)
      if(res?.data.status){
        toast.success(res.data.message)
        const tData = {
          token: res.data.token,
          user: res.data.data
        }
        localStorage.setItem("user", JSON.stringify(tData))
        router.push("/dashboard")
      }
      else{
        toast.error(res?.data?.message || "An error occurred during login.")
      }
    } catch (error) {
      console.error("Error logging in user:", error)
    }
  }

  useEffect(()=>{
    if(user){
      router.push("/dashboard")
    }
  },[])

  return (
   <div>
      <div className="w-full h-screen flex items-center justify-center px-4 lg:px-0">

        <div className="w-full lg:w-[480px] h-auto lg:h-[470px] rounded-lg  bg-white shadow-lg px-3  ">

          <div className="py-2 px-4">
            <p>Login to access your Account</p>
          </div>

          <div className="px-4 py-2">
            <form onSubmit={login}>
              <div>
                <label htmlFor="">Email</label>
                <input type="text" required name="" id="" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full py-3 px-5 rounded-lg border" placeholder="me@email.com" />
              </div>

              <div className="py-3">
                <label htmlFor="">Password</label>
                <input type="password" required name="" id="" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full py-3 px-5 rounded-lg border" placeholder="••••••••" />
              </div>

              <div className="py-2">
                <Link href="/forgotpassword">Forgot Password</Link>
              </div>

              <div className="py-2">
                <button type="submit" className="px-5 py-3 rounded-xl bg-black text-white font-semibold w-full">
                  <span>Sign In</span>
                </button>
              </div>

              <div className="mt-4 text-center">
                <p className="text-center">Don't have an account</p>
                <Link href="/create" className="text-red-500">Craate Account</Link>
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
  );
}
