import React, { useState } from "react";
import Keys from "./Keys";

const Calculator = () => {
  const keys = [
    "AC",
    "C",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    ".",
    "0",
    "EQUALS",
  ];

  const [showResult, setShowResult] = useState(false);
  const [display, setDisplay] = useState("");

  function calculateResult() {
    if (!display) {
      setDisplay("");
      return;
    }

    // allow only numbers, operators, parentheses, percent, dot and spaces
    const safePattern = /^[0-9+\-*/%.() ]+$/;
    if (!safePattern.test(display)) {
      setDisplay("Error");
      setShowResult(true);
      return;
    }

    try {
      // Evaluate expression.
      // NOTE: Using Function/eval is OK for demos but not recommended in production.
      const raw = Function(`"use strict"; return (${display})`)();

      if (raw === undefined || Number.isNaN(raw) || !isFinite(raw)) {
        setDisplay("Error");
        setShowResult(true);
        return;
      }

      // Round to 3 decimal places and trim trailing zeros
      const rounded = Math.round((raw + Number.EPSILON) * 1000) / 1000;
      // Convert to string so the display can append characters later
      setDisplay(String(rounded));
      setShowResult(true);
    } catch (error) {
      setDisplay("Error");
      setShowResult(true);
    }
  }

  const maxLimit = 15;

  function handleButton(value) {
    // Reset result styling when pressing other keys
    setShowResult(false);

    if (value === "AC") {
      setDisplay("");
    } else if (value === "C") {
      setDisplay((prev) => prev.slice(0, -1));
    } else if (isOperator(value)) {
      if (display === "" || isOperator(display[display.length - 1])) return;
      setDisplay((prev) => prev + value);
    } else if (value === "EQUALS") {
      calculateResult();
    } else {
      if (display.length >= maxLimit) return; // prevent overflow
      setDisplay((prev) => prev + value);
    }
  }

  function isOperator(char) {
    return ["*", "/", "%", "+", "-"].includes(char);
  }

  const operationClass =
    "text-[1.2rem] tracking-[2px] gap-[5px] items-center text-[rgba(255,255,255,0.5)] justify-end";
  const resultClass = "text-[1rem] font-bold text-white";

  return (
    <div className="min-w-[320px] bg-black flex flex-col gap-4 p-4 rounded-2xl">
      <div className="overflow-x-auto bg-[#141414] min-h-[100px] flex items-end justify-end flex-col p-4 rounded-[10px]">
        <div className={`${showResult ? resultClass : operationClass}`}>
          {display}
        </div>
      </div>
      <div className="grid grid-cols-[repeat(4,1fr)] gap-[0.3rem] p-2">
        {keys.map((item, index) => (
          <Keys
            label={item}
            key={index}
            keyClass={item === "EQUALS" ? "equal" : ""}
            onButtonClick={handleButton}
          />
        ))}
      </div>
    </div>
  );
};

export default Calculator;
