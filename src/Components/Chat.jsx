import React from "react";
import Answer from "./Answer";

const Chat = () => {
  return (
    <div className="w-[85%] mx-auto my-2 h-[82vh] overflow-y-auto pb-32 scrollbar-hide">
      <Answer />
    </div>
  );
};

export default Chat;
