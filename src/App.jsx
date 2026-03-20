import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Event: Button Click
  const handleClick = () => {
    setCount(count + 1);
  };

  // Event: Input Change
  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Event Handler Basics</h1>

      {/* Click Event */}
      <h2>Button Click Count: {count}</h2>
      <button onClick={handleClick}>Click Me</button>

      <hr />

      {/* Input Event */}
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
      />

      <h3>You typed: {text}</h3>
    </div>
  );
}

export default App;
