import React, { useContext } from "react";
import { dataContext } from "../Context/Context";
import { assets } from "../assets/assets";

const Recent = () => {
  const { data } = useContext(dataContext);

  return (
    <>
      {data.map((elem, idx) => {
        return (
          <div className="flex gap-2 items-center">
            <img src={assets.message_icon} alt="message" className="h-4 w-4" />
            <p className="text-sm whitespace-nowrap">{elem.prompt}</p>
          </div>
        );
      })}
    </>
  );
};

export default Recent;
