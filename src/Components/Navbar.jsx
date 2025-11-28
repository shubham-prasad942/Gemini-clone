import React from "react";
import { assets } from "../assets/assets";
import "remixicon/fonts/remixicon.css";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between min-w-full py-4 px-5">
      <div>
        <h1 className="text-[1.3rem] text-[#585a5c] font-medium">Gemini</h1>
      </div>
      <div className="flex gap-6.5 items-center">
        <button className="bg-[#dde3ea] rounded-lg text-sm px-7.5 py-1.5 font-medium hover:scale-97 cursor-pointer">
         <i className="ri-gemini-fill text-[#568beb] text-lg pr-0.5"></i>       Upgrade
        </button>
        <img
          src={assets.profileShub}
          alt="profile"
          className="rounded-full h-9"
        />
      </div>
    </div>
  );
};

export default Navbar;
