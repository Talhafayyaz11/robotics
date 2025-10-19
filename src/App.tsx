import React from "react";
import Navbar from "./components/navbar"
import Sidebar from "./components/sidebar";
import Control from "./components/control";
import Tool from "./components/tool";
import Status from "./components/status";
import Info from "./components/Info";



function App() {
    const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <>
    <Navbar value={value} handleChange={handleChange}/>
    <Sidebar />
    {value === 0 && <Control/>}
    {value === 1 && <Tool/>}
    {value === 2 && <Tool/>}
    {value === 3 && <Status/>}
    {value === 4 && <Info/>}
    </>
  )
}

export default App
