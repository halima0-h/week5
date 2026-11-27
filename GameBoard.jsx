import React from "react";
import Row from "./Row.jsx";

export default function GameBoard({ pastGuesses, evaluations, currentGuess, currentRow }) {
  return (
    <section className="board" aria-label="Wordle game board">
      {Array.from({ length: 6 }, (_, index) => {
        const isPast = index < pastGuesses.length;
        const guess = isPast ? pastGuesses[index] : index === currentRow ? currentGuess : "";
        return <Row key={index} guess={guess} evaluation={isPast ? evaluations[index] : []} active={index === currentRow} />;
      })}
    </section>
  );
}