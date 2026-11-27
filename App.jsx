import React, { useCallback, useEffect, useState } from "react";
import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import ResultModal from "./components/ResultModal.jsx";
import { ALLOWED_GUESSES, evaluateGuess, WORDS } from "./wordle.js";

const newSolution = () => WORDS[Math.floor(Math.random() * WORDS.length)];

export default function App() {
  const [solutionWord, setSolutionWord] = useState(newSolution);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");
  const [keyStatuses, setKeyStatuses] = useState({});

  const restart = () => {
    setSolutionWord(newSolution());
    setCurrentGuess("");
    setPastGuesses([]);
    setEvaluations([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
    setKeyStatuses({});
  };

  const handleKey = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE" || key === "BACK") {
      setCurrentGuess(value => value.slice(0, -1));
      setMessage("");
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        setMessage("Please enter five letters.");
        return;
      }
      if (!ALLOWED_GUESSES.has(currentGuess) && !WORDS.includes(currentGuess)) {
        setMessage("This word is not in the practice word list.");
        return;
      }
      const result = evaluateGuess(currentGuess, solutionWord);
      const nextGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(nextGuesses);
      setEvaluations(previous => [...previous, result]);
      setKeyStatuses(previous => {
        const updated = { ...previous };
        currentGuess.split("").forEach((letter, index) => {
          const rank = { absent: 1, present: 2, correct: 3 };
          if (!updated[letter] || rank[result[index]] > rank[updated[letter]]) updated[letter] = result[index];
        });
        return updated;
      });
      setCurrentGuess("");
      setMessage("");
      if (currentGuess === solutionWord) setGameStatus("WON");
      else if (nextGuesses.length === 6) setGameStatus("LOST");
      return;
    }

    if (/^[a-z]$/i.test(key) && currentGuess.length < 5) {
      setCurrentGuess(value => (value + key.toUpperCase()).slice(0, 5));
      setMessage("");
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      } else if (event.key === "Enter") {
        event.preventDefault();
        handleKey("ENTER");
      } else if (/^[a-z]$/i.test(event.key)) {
        handleKey(event.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  return (
    <main className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word in six attempts.</p>
      </header>
      <GameBoard pastGuesses={pastGuesses} evaluations={evaluations}
        currentGuess={currentGuess} currentRow={pastGuesses.length} />
      <div className="message" aria-live="polite">{message || " "}</div>
      <Keyboard onKey={handleKey} keyStatuses={keyStatuses} />
      <footer>Use your keyboard or click the letters above.</footer>
      <ResultModal status={gameStatus} solution={solutionWord} onRestart={restart} />
    </main>
  );
}