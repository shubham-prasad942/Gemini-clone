import React, { useContext } from "react";

const Box = ({ data }) => {
  return (
    <div
      className="h-45 w-45 bg-[#f0f4f9] p-4
    justify-between flex items-end flex-col rounded-lg shadow hover:bg-gray-200 cursor-pointer"
    >
      <p className="text-[#6e5858] font-medium">{data.text}</p>
      <img src={data.img} alt="icons" className="h-6.5" />
    </div>
  );
};

export default Box;
