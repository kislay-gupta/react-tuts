import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function Navbar() {
  return (
    <nav>
      <ul
        style={{
          display: "flex",
          gap: "2px",
          justifyContent: "space-between",
        }}
      >
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

function App() {
  const [count, setCount] = useState(10);
  const [initialValue, setInitialValue] = useState("kislay");
  let value = 0;
  const updateCount = () => {
    setCount(count + 1);
    value = value + 1;
    console.log(value);
  };
  return (
    <>
      <Navbar />
      <h1>Hello {initialValue}</h1>
      <button id="btn" onClick={updateCount}>
        click me {count}
      </button>
      <Navbar />
    </>
  );
}

export default App;
