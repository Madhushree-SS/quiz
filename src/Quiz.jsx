import React, { useEffect, useRef, useState } from "react";
import { QUESTIONS } from "./data";

export default function Quiz({ config, onBack }) {
  const { category, numQuestions, level } = config;
  const TIME_PER_Q = 25; // seconds
  const [questionList, setQuestionList] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState([]); // {qId, selected, correct}
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [notice, setNotice] = useState(null); // show messages like fewer questions available
  const timerRef = useRef(null);

  useEffect(() => {
    // build question pool
    let pool = QUESTIONS.filter((q) => q.category === category);
    if (level && level !== "Any") pool = pool.filter((q) => q.difficulty === level);
    // shuffle
    pool = pool.sort(() => Math.random() - 0.5);

    if (pool.length === 0) {
      setQuestionList([]);
      setNotice(null);
      return;
    }

    const actualNum = Math.min(numQuestions, pool.length);
    if (actualNum < numQuestions) {
      setNotice(`Only ${pool.length} questions available — starting quiz with ${actualNum}.`);
      // automatically clear notice after a few seconds
      setTimeout(() => setNotice(null), 4000);
    } else {
      setNotice(null);
    }

    setQuestionList(pool.slice(0, actualNum));
    // reset quiz state
    setIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setAnswers([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, numQuestions, level]);

  useEffect(() => {
    if (questionList.length > 0) startTimer();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, questionList]);

  function startTimer() {
    clearInterval(timerRef.current);
    setTimeLeft(TIME_PER_Q);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(null, true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  if (questionList.length === 0) {
    return (
      <div className="container">
        <h2>No questions found</h2>
        <p className="muted">Try a different level or category.</p>
        <button onClick={onBack}>Back</button>
      </div>
    );
  }

  const q = questionList[index];

  function handleSelect(i) {
    if (showExplanation) return;
    setSelected(i);
  }

  function handleSubmit(choiceIndex, timedOut = false) {
    const isCorrect = !timedOut && choiceIndex === q.correct_index;
    setAnswers((a) => [...a, { qId: q.id, selected: choiceIndex, correct: isCorrect }]);
    setShowExplanation(true);
    clearInterval(timerRef.current);

    setTimeout(() => {
      setShowExplanation(false);
      setSelected(null);
      if (index + 1 >= questionList.length) {
        // finished — keep index at last item, answers length will equal questionList
      } else {
        setIndex((i) => i + 1);
      }
    }, 1400);
  }

  // finished when answers collected equals number of questions
  const finished = answers.length === questionList.length;

  if (finished) {
    const score = answers.filter((a) => a.correct).length;
    return (
      <div className="container">
        <header className="header">
          <h2>Quiz complete 🎉</h2>
          <p className="muted">
            Category: <strong>{category}</strong> • Level: <strong>{level}</strong>
          </p>
        </header>

        <div className="card">
          <h3>
            Score: {score} / {questionList.length}
          </h3>

          <ul className="summary-list">
            {questionList.map((question, idx) => {
              const ans = answers[idx];
              const userChoice = ans ? ans.selected : null;
              const correctIdx = question.correct_index;
              return (
                <li key={question.id} className="summary-item">
                  <div className="qline">
                    <strong>
                      {idx + 1}. {question.text}
                    </strong>
                  </div>
                  <div className="small muted">
                    Your answer:{" "}
                    {userChoice === null || userChoice === undefined ? (
                      <em>— timed out</em>
                    ) : (
                      `${String.fromCharCode(65 + userChoice)}. ${question.options[userChoice]}`
                    )}
                  </div>
                  <div className={`small ${ans && ans.correct ? "correct" : "wrong"}`}>
                    Correct: {String.fromCharCode(65 + correctIdx)}. {question.options[correctIdx]}
                  </div>
                  <div className="explain small">{question.explanation}</div>
                </li>
              );
            })}
          </ul>

          <div className="actions">
            <button onClick={onBack}>Back to Categories</button>
            <button
              className="primary"
              onClick={() => {
                // restart same quiz: reload page for simplicity
                window.location.reload();
              }}
            >
              Restart
            </button>
          </div>
        </div>
      </div>
    );
  }

  // normal question view
  return (
    <div className="container">
      {notice && <div style={{ marginBottom: 12, padding: 10, background: "#fff7ed", borderRadius: 8 }}>{notice}</div>}
      <header className="header">
        <h2>
          {category} — Question {index + 1}/{questionList.length}
        </h2>
        <div className="muted">Time left: {timeLeft}s</div>
      </header>

      <div className="card">
        <div className="q-text" style={{ fontWeight: 600, marginBottom: 12 }}>
          {q.text}
        </div>

        <ul className="options" aria-live="polite">
          {q.options.map((opt, i) => {
            const isSelected = i === selected;
            const isCorrect = showExplanation && i === q.correct_index;
            const isWrong = showExplanation && isSelected && i !== q.correct_index;
            return (
              <li
                key={i}
                className={`option ${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""} ${
                  isWrong ? "wrong" : ""
                }`}
                onClick={() => handleSelect(i)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSelect(i);
                }}
              >
                <span className="opt-label">{String.fromCharCode(65 + i)}</span>
                <span className="opt-text">{opt}</span>
              </li>
            );
          })}
        </ul>

        <div className="actions" style={{ marginTop: 12 }}>
          {!showExplanation ? (
            <button
              className="primary"
              onClick={() => handleSubmit(selected, false)}
              disabled={selected === null && timeLeft > 0}
            >
              Submit
            </button>
          ) : (
            <div className="explain">{q.explanation}</div>
          )}

          <button className="ghost" onClick={onBack}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}
