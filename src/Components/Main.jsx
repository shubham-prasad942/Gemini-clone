import React from "react";
import Navbar from "./Navbar";
import MainHead from "./MainHead";
import Boxes from "./Boxes";
import Input from "./Input";

const Main = () => {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <MainHead />
      <Boxes />
      <Input />
    </div>
  );
};

export default Main;
