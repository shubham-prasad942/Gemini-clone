import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { dataContext } from "../Context/Context";
import Recent from "./Recent";

const Sidebar = () => {
  const {extended,setExtended} = useContext(dataContext);
  const {showResponse} = useContext(dataContext);

  return (
    <div
      className={
        extended
          ? "min-h-screen w-38 bg-[#f0f4f9]  flex flex-col justify-between px-3 py-5"
          : "min-h-screen w-20 bg-[#f0f4f9] items-center flex flex-col justify-between px-3 py-5"
      }
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-7">
          <div className="h-4  w-5 ml-2.5 cursor-pointer overflow-hidden">
            <img
              src={assets.menu_icon}
              alt="menu"
              className="h-full w-full object-cover"
              onClick={function () {
                setExtended((prev) => !prev);
              }}
            />
          </div>

          <div
            className={
              extended
                ? "flex bg-[#e6eaf1] rounded-4xl items-center px-3 py-2.5 gap-2 cursor-pointer"
                : " hover:bg-[#e6eaf1] rounded-full h-10 w-10 flex items-center justify-center cursor-pointer"
            }
          >
            <img src={assets.plus_icon} alt="" className="h-5" />
            {extended && (
              <p className="text-[0.9rem] text-[#8a97aa]">New Chat</p>
            )}
          </div>
        </div>

        {extended && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[#556070]">Recents</h3>
          {showResponse ? <Recent/>  : null}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-2 items-center cursor-pointer hover:bg-gray-300 rounded-2xl py-1 px-1">
          <img src={assets.setting_icon} alt="setting" className="h-5" />
          {extended ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
