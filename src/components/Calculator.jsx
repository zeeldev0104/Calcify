import React, { useState, useEffect, useRef } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");
  const calculatorRef = useRef(null);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (error) {
      setInput("Error");
    }
  };

  const handleKeyPress = (event) => {
    const key = event.key;

    // Prevent form submission or any default action for Enter
    if (key === "Enter") {
      event.preventDefault(); // Prevent default Enter key behavior
      handleCalculate(); // Perform calculation
    }

    // Handle numeric keys, operators, and the decimal point
    else if (/[0-9+\-*/.]/.test(key)) {
      handleClick(key);
    }
    // Handle Backspace key to remove the last character
    else if (key === "Backspace") {
      setInput(input.slice(0, -1)); // Remove the last character
    }
  };

  // Automatically focus the calculator when the page loads
  useEffect(() => {
    calculatorRef.current.focus(); // Focus the calculator container
  }, []);

  // Add event listener for keyboard inputs on the calculator div
  useEffect(() => {
    const calculatorDiv = calculatorRef.current;
    calculatorDiv.addEventListener("keydown", handleKeyPress);

    return () => {
      calculatorDiv.removeEventListener("keydown", handleKeyPress);
    };
  }, [input]);

  return (
    <div className="calculator" tabIndex="0" ref={calculatorRef}>
      {/* The tabIndex allows the div to be focusable */}
      <div className="input-screen">{input}</div>
      <div className="buttons">
        <button className="btn btn-secondary" onClick={() => handleClick("7")}>
          7
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("8")}>
          8
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("9")}>
          9
        </button>
        <button className="btn btn-danger" onClick={handleClear}>
          C
        </button>

        <button className="btn btn-secondary" onClick={() => handleClick("4")}>
          4
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("5")}>
          5
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("6")}>
          6
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("/")}>
          /
        </button>

        <button className="btn btn-secondary" onClick={() => handleClick("1")}>
          1
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("2")}>
          2
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("3")}>
          3
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("*")}>
          *
        </button>

        <button className="btn btn-secondary" onClick={() => handleClick("0")}>
          0
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick(".")}>
          .
        </button>
        <button className="btn btn-success" onClick={handleCalculate}>
          =
        </button>
        <button className="btn btn-secondary" onClick={() => handleClick("-")}>
          -
        </button>
      </div>
    </div>
  );
};

export default Calculator;