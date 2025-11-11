import React from "react";

function Snake({ snake, snakeColor }) {
  return (
    <div>
      {snake.map((box, i) => (
        <div
          key={i}
          style={{
            width: "15px",
            height: "15px",
            backgroundColor: snakeColor,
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
