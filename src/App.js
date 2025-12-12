import { useState } from "react";
import "./App.css";

export default function App() {
  return <Counter />;
}

function Counter() {
  const [step, setStep] = useState(0);
  const [counter, setCounter] = useState(0);

  //  TODAY'S DATE
  const baseDate = new Date();
  // console.log(baseDate);

  const currentDate = new Date(baseDate);
  currentDate.setDate(baseDate.getDate() + counter);
  console.log(currentDate);

  // Format date parts
  const dayName = currentDate.toLocaleDateString("en-US", { weekday: "long" });
  console.log(dayName);

  const dateStr = currentDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  console.log(dateStr);

  const year = currentDate.getFullYear();
  console.log(year);

  function handleCounterMinus() {
    setCounter((c) => (step > 0 ? c - step : c - 1));
  }

  function handleCounterPlus(e) {
    setCounter((c) => (step > 0 ? c + step : c + 1));
  }

  function handleReset() {
    setStep(0);
    setCounter(0);
  }

  return (
    <div className="App">
      <div className="container">
        <div className="step">
          <input
            type="range"
            id="myRange"
            min={0}
            max={10}
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          />
          {step}
        </div>

        <div className="counter">
          <button onClick={handleCounterMinus}>-</button>
          <input
            type="text"
            value={counter}
            onChange={(e) => setCounter(Number(e.target.value))}
          />
          <button onClick={handleCounterPlus}>+</button>
        </div>
        <p>
          {/* TODAY */}
          {counter === 0 ? `Today is ${dateStr} ` : ``}
          {counter > 0 && `After ${counter} day, ${dayName}  ${dateStr}`}
          {counter < 0 &&
            `${Math.abs(counter)} days ago , ${dayName}  ${dateStr}`}
        </p>
        {(step !== 0) | (counter !== 0) ? (
          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}
