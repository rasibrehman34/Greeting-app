import { useState } from "react";
import "./App.css";

function App() {
  const [name, setname] = useState("");


  const handleChange = (e) => {
    setname(e.target.value);
  };


  return (
    <>
      <div className="container">
        <h2 className="head">Greeting App</h2>
        <input
          type="text" value={name} onChange={handleChange}  placeholder="Enter your Name" />
        <h2>{name && `Hello, ${name}`}</h2>
      </div>
    </>
  );
}

export default App;
