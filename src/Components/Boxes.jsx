import React, { useContext } from "react";
import { dataContext } from "../Context/Context";
import Box from "./Box";
import Chat from "./Chat";

const Boxes = () => {
  const data = useContext(dataContext);
  const { showResponse } = useContext(dataContext);
  return (
    <>
      {showResponse ? (
        <Chat />
      ) : (
        <div className="w-full h-auto justify-center px-8  py-2 flex items-center gap-5 ">
          {data.obj.map((elem, idx) => {
            return <Box key={idx} data={elem} />;
          })}
        </div>
      )}
    </>
  );
};

export default Boxes;
