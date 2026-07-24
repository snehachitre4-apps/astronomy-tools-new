import React from "react";
import { motion } from "framer-motion";

export default function TriviaQuestion({
  question,
  selectedChoice,
  isAnswered,
  onSelect,
}) {
  return (
    <div>
      <p className="trivia-category">{question.category}</p>
      <h3 className="trivia-question-text">{question.question}</h3>

      <div className="trivia-choices">
        {question.choices.map((choice, index) => {
          let className = "trivia-choice";
          if (isAnswered) {
            if (index === question.answerIndex) {
              className += " trivia-choice--correct";
            } else if (index === selectedChoice) {
              className += " trivia-choice--incorrect";
            }
          }
          return (
            <motion.button
              key={choice}
              className={className}
              disabled={isAnswered}
              onClick={() => onSelect(index)}
              whileHover={isAnswered ? undefined : { scale: 1.03 }}
              whileTap={isAnswered ? undefined : { scale: 0.97 }}
              animate={
                isAnswered && index === question.answerIndex
                  ? { scale: [1, 1.06, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.25 }}
            >
              {choice}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
