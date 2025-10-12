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

const IncreaseBtn = ({ count, name, setCount }) => {
  console.log("inside increase button");
  console.log(count, "inside increase button");

  const updateCount = () => {
    setCount(count + 1);
  };
  return (
    <button id="btn" onClick={updateCount}>
      {name} {count}
    </button>
  );
};

const DecreaseBtn = (props) => {
  const { count, name, setCount, initialValue } = props;
  console.log(props, "inside decrease button");

  const updateCount = () => {
    setCount(count - 1);
  };
  return (
    <button id="btn" onClick={updateCount}>
      {name} {count}
    </button>
  );
};

function App() {
  const [count, setCount] = useState(1);
  const [initialValue, setInitialValue] = useState("kislay");
  return (
    <>
      <Navbar />
      <IncreaseBtn count={count} name="increase" setCount={setCount} />
      <DecreaseBtn
        count={count}
        name="decrease"
        setCount={setCount}
        initialValue={initialValue}
      />
      <h1>Hello {initialValue}</h1>

      <Navbar />
    </>
  );
}

export default App;
