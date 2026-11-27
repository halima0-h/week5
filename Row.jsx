import React from "react";
import Tile from "./Tile.jsx";

export default function Row({ guess = "", evaluation = [], active = false }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile key={index} letter={guess[index] || ""} status={evaluation[index] || ""} active={active} />
      ))}
    </div>
  );
}