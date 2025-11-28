import React from "react";
import Sidebar from "./Components/Sidebar";
import Main from "./Components/Main";


const App = () => {
  return (
    <div className="flex w-full h-full">
        <Sidebar />
        <Main />        
    </div>
  );
};

export default App;
