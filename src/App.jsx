import React, { useState } from "react";
import "./App.css";
import Calculator from "./components/Calculator";
import AgeCalculator from "./components/AgeCalculator";

function App() {
  // State to toggle between Calculator and AgeCalculator
  const [showAgeCalculator, setShowAgeCalculator] = useState(false);

  return (
    <div className="App">
      <div className="container text-center">
        <h1 className="text-light mb-4">Calculator App</h1>

        {/* Toggle Container */}
        <div className="toggle-container mb-4">
          {/* Calculator toggle option */}
          <div
            className={`toggle-option ${!showAgeCalculator ? "active" : ""}`}
            onClick={() => setShowAgeCalculator(false)}
          >
            Calculator
          </div>

          {/* Age Calculator toggle option */}
          <div
            className={`toggle-option ${showAgeCalculator ? "active" : ""}`}
            onClick={() => setShowAgeCalculator(true)}
          >
            Age Calculator
          </div>
        </div>

        {/* Render either Calculator or AgeCalculator based on state */}
        {showAgeCalculator ? <AgeCalculator /> : <Calculator />}
      </div>
    </div>
  );
}

export default App;
