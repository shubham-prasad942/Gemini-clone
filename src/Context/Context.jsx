import React, { createContext, useState } from "react";
import { assets } from "../assets/assets";
export const dataContext = createContext();

const Context = (props) => {
  const [prompt, setPrompt] = useState("");
  const [data, setData] = useState([]);
  const [extended, setExtended] = useState(false)
  const obj = [
    {
      text: "Suggest beautiful places to see on an upcoming road trip",
      img: assets.compass_icon,
    },
    {
      text: "Briefly summarize this concept: urban planning",
      img: assets.bulb_icon,
    },
    {
      text: "Brainstorm team bonding activities for our work retreat",
      img: assets.message_icon,
    },
    { text: "Tell me about React js and React native", img: assets.code_icon },
  ];
  const [showResponse, setResponse] = useState(false);
  return (
    <dataContext.Provider
      value={{
        obj,
        prompt,
        setPrompt,
        data,
        setData,
        showResponse,
        setResponse,
        extended,
        setExtended
      }}
    >
      {props.children}
    </dataContext.Provider>
  );
};

export default Context;
