import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { dataContext } from "../Context/Context";
import { GoogleGenAI } from "@google/genai";

const Input = () => {
  const key = import.meta.env.VITE_API_KEY;
  const [flag, setflag] = useState(false);
  const { prompt, setPrompt, data, setData, setResponse, extended } =
    useContext(dataContext);
  const ai = new GoogleGenAI({
    apiKey: key,
  });

  const sendButton = (e) => {
    if (e.target.value.trim().length === 0) {
      setflag(false);
    } else {
      setflag(true);
    }
  };

  const updatePrompt = (val) => {
    setPrompt(val);
  };

  const getData = async () => {
    try {
      const response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: prompt,
        maxOutputTokens: 30,
      });
      let text = response.text
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/#+/g, "")
        .replace(/`/g, "")
        .replace(/~/g, "");
      console.log(text);
      setData((prev) => [
        ...prev,
        {
          prompt: prompt,
          response: text,
        },
      ]);
      setResponse(true);
      setPrompt("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={
        !extended
          ? "fixed bottom-2 left-[55%] -translate-x-1/2 w-full max-w-4xl flex items-center bg-white shadow-lg rounded-3xl p-4"
          : "fixed bottom-2 left-[57%] -translate-x-1/2 w-full max-w-4xl flex items-center bg-white shadow-lg rounded-3xl p-4"
      }
    >
      <input
        type="text"
        placeholder="Enter a prompt here"
        className="flex-grow bg-transparent text-lg text-gray-800 outline-none placeholder:text-gray-500 font-normal"
        onInput={sendButton}
        onChange={(e) => {
          updatePrompt(e.target.value);
        }}
        value={prompt}
      />
      {flag ? (
        <div className="h-5 w-5 cursor-pointer" onClick={getData}>
          <img
            src={assets.send_icon}
            alt="sendIcon"
            className="h-full w-full"
          />
        </div>
      ) : null}
    </div>
  );
};

export default Input;
