import { useState } from 'react';
import './App.css';

function App() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");

  const calculate = () => {
    const d = parseFloat(distance);
    const t = parseFloat(time);
    const s = parseFloat(speed);

    if (!isNaN(t) && !isNaN(s) && (distance === "" || isNaN(d))) {
      const result = s * t;
      setDistance(result.toFixed(2));
      return;
    }

    if (!isNaN(d) && !isNaN(s) && (time === "" || isNaN(t))) {
      const result = d / s;
      setTime(result.toFixed(2));
      return;
    }

    if (!isNaN(d) && !isNaN(t) && (speed === "" || isNaN(s))) {
      const result = d / t;
      setSpeed(result.toFixed(2));
      return;
    }

  
  };

  return (
    <>
      <div className="container">
        <h1>Speed Calculator</h1>

        <input
          className="input"
          type="number"
          placeholder="Enter Distance"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
        <br /><br />

        <input
          className="input"
          type="number"
          placeholder="Enter Time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <br /><br />

        <input
          className="input"
          type="number"
          placeholder="Enter Speed"
          value={speed}
          onChange={(e) => setSpeed(e.target.value)}
        />
        <br /><br />

        <button onClick={calculate}>Calculate</button>
      </div>

      <div className="result">
        {distance && <h3>Distance: {distance} units</h3>}
        {time && <h3>Time: {time} units</h3>}
        {speed && <h3>Speed: {speed} units</h3>}
      </div>
    </>
  );
}

export default App;
