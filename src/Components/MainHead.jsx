import React, { useContext } from "react";
import { dataContext } from "../Context/Context";

const MainHead = () => {
  const { showResponse } = useContext(dataContext);
  return (
    <>
      {!showResponse ? (
        <div className="px-18 py-1">
          <h1 className="text-[2.3rem] font-semibold text-[#3185fe] text-center">
            Hello, <span>Shubham</span>
          </h1>
        </div>
      ) : null}
    </>
  );
};

export default MainHead;
