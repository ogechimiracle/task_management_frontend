"use client"

import { IoIosArrowBack } from "react-icons/io";
import Link from "next/link";
import { KeyboardEvent, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { verifyCode, sendCode } from "@/api/auth";
import { toast } from "react-toastify";




function VerifyPage() {
    const params = useSearchParams();
    const to = params.get("to");
    const router = useRouter();

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(60);
    const refs = useRef<Array<HTMLInputElement | null>>([]);

    const handlePaste = (e: any) => {
        const pasted = e.clipboardData.getData('text').slice(0, 6).split('');
        if (!pasted.every((x: any) => /\d/.test(x))) return;
        const next = [...otp];
        pasted.forEach((d: string, i: number) => (next[i] = d));
        setOtp(next);
        refs.current[Math.min(pasted.length - 1, 5)]?.focus();
    };

    const verify = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) return setMessage('Please enter all 6 digits');

        setLoading(true);

        try {
            if (to) {
                const data = { to, code }
                const res = await verifyCode(data)
                if (res?.data?.status) {
                    toast.success(res.data.message)
                    router.push("/reset?email=" + to)
                }
                else {
                    toast.error(res?.data?.message || "An error occurred while sending the code")
                }
            }
        } catch (error: any) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    };

    const resendCode = async() => {
        if(to){
            try{
                const res = await sendCode(to)
                if(res?.data?.status){
                    toast.success(res.data.message)
                }
            }
        catch(error:any){
            toast.error(error?.response?.data?.message || "An error occurred while sending the code")
        }
        };
    }

    const handleChange = (value: string, i: number): void => {
        if (!/\d/.test(value) && value !== '') return;
        const next = [...otp];
        next[i] = value;
        setOtp(next);
        if (value && i < 5) refs.current[i + 1]?.focus();
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, i: number): void => {
        if (e.key === 'Backspace' && !otp[i] && i > 0) {
            refs.current[i - 1]?.focus();
        } else if (e.key === 'ArrowLeft' && i > 0) {
            refs.current[i - 1]?.focus();
        } else if (e.key === 'ArrowRight' && i < 5) {
            refs.current[i + 1]?.focus();
        }
    };

    return (
        <div className="w-full h-screen flex items-center justify-center px-4 lg:px-0 bg-teal-50">
            <div className="w-full lg:w-[480px] h-auto lg:h-[470px] rounded-xl bg-white shadow-lg">
                <Link href="/forgotpassword">
                    <button className="p-4 flex items-center gap-2">
                        <IoIosArrowBack /><span>Back</span>
                    </button>
                </Link>
                <div className="p-12">
                    <h1 className="font-bold text-xl py-2">Enter Verification Code</h1>
                    <p className="text-sm text-gray-600">The verification code has been sent to <span className="font-bold text-black
                    ">{to}</span></p>
                    <form onSubmit={verify}>
                        <div className="flex gap-2 mt-1">
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    ref={(el) => {
                                        refs.current[i] = el;
                                    }}
                                    value={digit}
                                    maxLength={1}
                                    onChange={(e) => handleChange(e.target.value, i)}
                                    onKeyDown={(e) => handleKeyDown(e, i)}
                                    className="w-12 h-14 text-center text-2xl border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            ))}
                        </div>
                        <div className="mt-2">
                            <button type="submit" className="px-5 py-3 rounded-md bg-teal-800 text-lg text-white w-full mt-4">
                                Verify Code
                            </button>
                        </div>
                    </form>
                </div>
                <div className="text-center mt-6">

                    <button onClick={resendCode} className="text-blue-600 font-medium hover:underline">
                        Resend Code
                    </button>
                </div>
            </div>
        </div>
    );
}

export default VerifyPage