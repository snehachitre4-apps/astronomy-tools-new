import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Card from "../common/Card";
import Button from "../common/Button";
import TriviaQuestion from "./TriviaQuestion";
import TriviaSummary from "./TriviaSummary";
import CategorySelect from "./CategorySelect";
import triviaQuestions from "../../data/triviaQuestions";
import { shuffle } from "./shuffle";
import "./trivia.css";

const MAX_QUESTIONS = 25;
const MIXED = "Mixed";

export default function TriviaGame() {
  const categories = useMemo(() => {
    const unique = [...new Set(triviaQuestions.map((q) => q.category))];
    return [MIXED, ...unique];
  }, []);

  const [phase, setPhase] = useState("select");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const startRound = (category) => {
    const pool =
      category === MIXED
        ? triviaQuestions
        : triviaQuestions.filter((q) => q.category === category);

    setSelectedCategory(category);
    setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS));
    setCurrentIndex(0);
    setScore(0);
    setSelectedChoice(null);
    setIsAnswered(false);
    setPhase("playing");
  };

  const handleSelect = (choiceIndex) => {
    if (isAnswered) return;
    setSelectedChoice(choiceIndex);
    setIsAnswered(true);
    if (choiceIndex === currentQuestion.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setPhase("summary");
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedChoice(null);
    setIsAnswered(false);
  };

  const handleReplay = () => startRound(selectedCategory);
  const handleChangeCategory = () => setPhase("select");

  return (
    <div className="apod-main-layout">
      <Card wide>
        <h3>Astronomy Trivia</h3>
        {phase === "playing" && (
          <p className="sub-text">
            {selectedCategory} — Question {currentIndex + 1} of {questions.length}
          </p>
        )}
        {phase === "summary" && <p className="sub-text">Round complete</p>}

        <AnimatePresence mode="wait">
          {phase === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CategorySelect categories={categories} onSelect={startRound} />
            </motion.div>
          )}

          {phase === "playing" && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                >
                  <TriviaQuestion
                    question={currentQuestion}
                    selectedChoice={selectedChoice}
                    isAnswered={isAnswered}
                    onSelect={handleSelect}
                  />
                </motion.div>
              </AnimatePresence>
              {isAnswered && (
                <Button onClick={handleNext}>
                  {isLastQuestion ? "See Results" : "Next Question"}
                </Button>
              )}
            </motion.div>
          )}

          {phase === "summary" && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <TriviaSummary
                score={score}
                total={questions.length}
                onReplay={handleReplay}
                onChangeCategory={handleChangeCategory}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
