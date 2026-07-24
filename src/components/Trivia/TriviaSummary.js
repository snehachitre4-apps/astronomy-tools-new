import React from "react";
import Button from "../common/Button";

export default function TriviaSummary({ score, total, onReplay, onChangeCategory }) {
  const pct = Math.round((score / total) * 100);
  let message = "Keep exploring the cosmos!";
  if (pct === 100) message = "Perfect score — you're a true astronomer!";
  else if (pct >= 70) message = "Great job — you know your stuff!";
  else if (pct >= 40) message = "Not bad — the universe is vast!";

  return (
    <div className="trivia-summary">
      <h3>Quiz Complete!</h3>
      <p className="trivia-score">
        You scored {score} / {total}
      </p>
      <p className="sub-text">{message}</p>
      <Button onClick={onReplay}>Play Again</Button>
      <Button variant="ghost" onClick={onChangeCategory}>Choose Different Category</Button>
    </div>
  );
}
