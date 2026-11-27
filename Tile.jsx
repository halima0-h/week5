import React from "react";

export default function Tile({ letter, status = "", active = false }) {
  const classes = ["tile", status, active && letter ? "filled" : ""].filter(Boolean).join(" ");
  return <div className={classes} aria-label={letter ? `Letter ${letter}` : "Empty tile"}>{letter}</div>;
}