import React from "react";

const Keys = ({ label, keyClass, onButtonClick }) => {
  const equalClass =
    "col-[span_2] bg-yellow-600 text-white font-semibold hover:bg-[#4ccdc6]";

  return (
    <div
      className={`bg-[#141413] flex cursor-pointer items-center justify-center p-4 rounded hover:bg-[#4ccdc742] ${
        keyClass === "equal" ? equalClass : ""
      }`}
      onClick={() => onButtonClick(label)}
    >
      {label}
    </div>
  );
};

export default Keys;
