import { useState } from "react";
import "./App.css";

function App() {
  const [color1, setColor1] = useState("#ff0000");
  const [color2, setColor2] = useState("#0000ff");
  const [direction, setDirection] = useState("to right");

  const gradient = `linear-gradient(${direction}, ${color1}, ${color2})`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`background: ${gradient};`);
    alert("CSS copied to clipboard!");
  };

  return (
    <div className="app">
      <h1>🎨 CSS Gradient Generator</h1>

      <div className="controls">
        <div>
          <label>Color 1:</label>
          <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} />
        </div>

        <div>
          <label>Color 2:</label>
          <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} />
        </div>

        <div>
          <label>Direction:</label>
          <select value={direction} onChange={(e) => setDirection(e.target.value)}>
            <option value="to right">→ Right</option>
            <option value="to left">← Left</option>
            <option value="to top">↑ Top</option>
            <option value="to bottom">↓ Bottom</option>
            <option value="to top right">↗ Top Right</option>
            <option value="to bottom left">↙ Bottom Left</option>
          </select>
        </div>
      </div>

      <div className="preview" style={{ background: gradient }}></div>

      <button onClick={copyToClipboard}>Copy CSS</button>
    </div>
  );
}

export default App;
