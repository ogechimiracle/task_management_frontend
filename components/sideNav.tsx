'use client'

import Link from "next/link";
import { nav_links } from "@/utils/constants";
import { usePathname } from "next/navigation";
import {FaSignOutAlt} from "react-icons/fa"
import { useEffect,useState } from "react";



function SideNav(){
    
    const pathname = usePathname();
    const [user, setUser]= useState<any|null>([])
    const logout = ()=>{
        localStorage.removeItem("user")
        window.location.href = "/"
    }

    useEffect(()=>{
        const userData = localStorage.getItem("user");
        if (userData) {
          try {
            setUser(JSON.parse(userData));
          } catch (error) {
            console.error("Failed to parse user data from localStorage", error);
            setUser(null);
          }
        }
    },[])

    return (
      <aside className=" hidden lg:block h-screen w-[320px] bg-black fixed left-0 top-0 text-white py-5 px-4 ">
        <div>
          <p className="text-xl font-bold">Task Management</p>
          <small className="text-md text-gray-300 font-semibold">
            {user?.user?.name ? user.user.name : "Guest"}
          </small>
        </div>

        <div className="mt-12 flex flex-col ">
          {nav_links.map((item, index) => (
            <Link
              href={item.link}
              key={index}
              className={`py-4 px-2  hover:text-black rounded-lg font-semibold ${pathname === item.link ? "bg-white text-black font-bold" : "hover:bg-white/50"}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="mt-5">
          <button
            className="flex items-center gap-x-4 justify-center bg-white text-black rounded-lg py-2 px-5"
            onClick={logout}
          >
            <span>Logout</span>
            <FaSignOutAlt size={30} className="" />
          </button>
        </div>
      </aside>
    );

}

export default SideNav;