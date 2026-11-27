import React from "react";

export default function ResultModal({ status, solution, onRestart }) {
  if (status === "IN_PROGRESS") return null;
  const won = status === "WON";
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className="modal">
        <h2 id="result-title">{won ? "Congratulations!" : "Game over"}</h2>
        <p>{won ? "You guessed the word correctly." : "You used all six attempts."}</p>
        <p>The correct word was <strong>{solution}</strong>.</p>
        <button className="restart" onClick={onRestart}>Play again</button>
      </div>
    </div>
  );
}