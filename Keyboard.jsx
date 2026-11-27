import React from "react";

const KEYS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEYS.map((line, index) => (
        <div className="key-row" key={line}>
          {index === 2 && <button className="key wide" onClick={() => onKey("ENTER")}>ENTER</button>}
          {line.split("").map(letter => (
            <button key={letter} className={`key ${keyStatuses[letter] || ""}`} onClick={() => onKey(letter)}>{letter}</button>
          ))}
          {index === 2 && <button className="key wide" onClick={() => onKey("BACKSPACE")} aria-label="Backspace">⌫</button>}
        </div>
      ))}
    </div>
  );
}