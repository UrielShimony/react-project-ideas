import React from "react";

function Snake({ snake, color }) {
  return (
    <div>
      {snake.map((box, i) => (
        <div
          key={i}
          style={{
            width: "15px",
            height: "15px",
            backgroundColor: color || "#e7da3d", // Use provided color or default
            margin: "5px",
            position: "absolute",
            left: `${box.x}%`,
            top: `${box.y}%`,
            zIndex: 1,
          }}
        />
      ))}
    </div>
  );
}

export default Snake;
