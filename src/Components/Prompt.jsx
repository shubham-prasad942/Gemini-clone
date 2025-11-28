import React from "react";
import { assets } from "../assets/assets";

const Prompt = ({text}) => {
  return (
    <div>
      <div className="flex gap-4 h-auto w-auto items-center p-2 rounded-xl ">
        <img src={assets.profileShub} alt="" className="rounded-full h-9" />
        <p className="text-lg text-gray-900">{text}</p>
      </div>
    </div>
  );
};

export default Prompt;
