import React, { useContext } from "react";
import Prompt from "./Prompt";
import Response from "./Response";
import { dataContext } from "../Context/Context";

const Answer = () => {
  const { data } = useContext(dataContext);
  return (
    <div className="flex flex-col gap-6 h-auto w-auto items-start justify-start">
      {data.map((elem, idx) => {
        return (
          <div key={idx}>
            <Prompt text={elem.prompt} />
            <Response text={elem.response}/>
          </div>
        );
      })}
    </div>
  );
};

export default Answer;
