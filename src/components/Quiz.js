"use client";
import {useEffect, useState, useCallback} from "react";

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyperlinks and Text Markup Language",
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Transfer Markup Language",
        ],
        answer: 1,
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2,
    },
    {
        question: "Which is not a JavaScript Framework?",
        options: ["React", "Angular", "Vue", "Python"],
        answer: 3,
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Creative Style System",
            "Computer Style Sheets",
            "Colorful Style Sheets",
        ],
        answer: 0,
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
    },
    {
        question: "What is the correct syntax for referring to an external JavaScript file?",
        options: [
            "<script href='script.js'>",
            "<script name='script.js'>",
            "<script src='script.js'>",
            "<script file='script.js'>",
        ],
        answer: 2,
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Oracle", "Sun Microsystems"],
        answer: 1,
    },
    {
        question: "What is the purpose of the 'alt' attribute in an <img> tag?",
        options: [
            "To specify the image size",
            "To provide alternative text for the image",
            "To align the image",
            "To add a border to the image",
        ],
        answer: 1,
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        answer: 2,
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Document Orientation Model",
            "Digital Object Management",
        ],
        answer: 0,
    },
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        options: ["append()", "push()", "add()", "insert()"],
        answer: 1,
    },
    {
        question: "What is the correct way to declare a variable in JavaScript (ES6+)?",
        options: ["var x = 10;", "let x = 10;", "variable x = 10;", "int x = 10;"],
        answer: 1,
    },
    {
        question: "Which of the following is NOT a valid HTTP method?",
        options: ["GET", "POST", "FETCH", "DELETE"],
        answer: 2,
    },
    {
        question: "What does JSON stand for?",
        options: [
            "JavaScript Object Notation",
            "Java Standard Object Notation",
            "JavaScript Oriented Notation",
            "Java Syntax Object Notation",
        ],
        answer: 0,
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["text-size", "font-size", "text-style", "font-weight"],
        answer: 1,
    },
];

export default function Quiz() {
    const [started, setStarted] = useState(false);
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(20);
    const [quizOver, setQuizOver] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showReview, setShowReview] = useState(false);


    const question = questions[current];

    const handleNext = useCallback(() => {
        // Save the user's answer
        setUserAnswers([...userAnswers, selected]);

        if (selected === question.answer) setScore(score + 1);
        setSelected(null);
        if (current + 1 < questions.length) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrent(current + 1);
                setTimeLeft(20);
                setIsTransitioning(false);
            }, 500);
        } else {
            setQuizOver(true);
        }
    }, [selected, question.answer]);

    useEffect(() => {
        if (isTransitioning) return;
        if (timeLeft === 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            handleNext();
            return;
        }
        const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
        return () => clearTimeout(timer);
    }, [timeLeft, isTransitioning, handleNext]);

    const handleOptionClick = (index) => {
        setSelected(index);
    };

    const handleStart = () => {
        setIsTransitioning(true);
        setTimeout(() => {
            setStarted(true);
            setCurrent(0);
            setScore(0);
            setTimeLeft(20);
            setSelected(null);
            setQuizOver(false);
            setIsTransitioning(false);
        }, 300)
    };

    const handleRestart = () => {
        setIsTransitioning(true);
        setTimeout(() => {
            setCurrent(0);
            setScore(0);
            setTimeLeft(20);
            setSelected(null);
            setQuizOver(false);
            setUserAnswers([]);
            setShowReview(false);
            setIsTransitioning(false);
        }, 300);
    };

    const handleExit = () => {
        setIsTransitioning(true);
        setTimeout(() => {
            setStarted(false);
            setCurrent(0);
            setScore(0);
            setTimeLeft(20);
            setSelected(null);
            setQuizOver(false);
            setUserAnswers([]);
            setShowReview(false);
            setIsTransitioning(false);
        }, 300);
    };

    // started state

    if (!started) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div
                    className={`text-center bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md min-h-[500px] transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                    <div className="py-[40%] px-0">
                        <h1 className="text-3xl font-bold mb-4">Welcome to the Quiz</h1>
                        <p className="mb-6 text-gray-300">Test your knowledge with a short quiz. You have 20s per
                            question.</p>
                        <button
                            onClick={handleStart}
                            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg transition-colors"
                        >
                            Start Quiz
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (quizOver) {
        if (showReview) {
            return (
                <div className="min-h-screen flex items-center justify-center">
                    <div className={`bg-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-4xl transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                        <h2 className="text-2xl font-bold mb-6 text-center">Quiz Review</h2>
                        <p className="text-center mb-6 text-lg">
                            Your Score: {score} / {questions.length}
                        </p>

                        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                            {questions.map((q, index) => {
                                const userAnswer = userAnswers[index];
                                const isCorrect = userAnswer === q.answer;

                                return (
                                    <div key={index} className={`border rounded-lg p-4 ${isCorrect ? 'border-green-500 bg-green-900/20' : 'border-red-500 bg-red-900/20'}`}>
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="font-semibold text-lg">Question {index + 1}</h3>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                                {isCorrect ? '✓ Correct' : '✗ Wrong'}
                                            </span>
                                        </div>

                                        <p className="mb-4 text-gray-200">{q.question}</p>

                                        <div className="space-y-2">
                                            {q.options.map((opt, i) => {
                                                const isUserAnswer = userAnswer === i;
                                                const isCorrectAnswer = q.answer === i;

                                                let bgColor = 'bg-gray-700';
                                                let borderColor = 'border-gray-600';
                                                let label = '';

                                                if (isCorrectAnswer) {
                                                    bgColor = 'bg-green-600/30';
                                                    borderColor = 'border-green-500';
                                                    label = '✓ Correct Answer';
                                                }

                                                if (isUserAnswer && !isCorrect) {
                                                    bgColor = 'bg-red-600/30';
                                                    borderColor = 'border-red-500';
                                                    label = '✗ Your Answer';
                                                }

                                                if (isUserAnswer && isCorrect) {
                                                    label = '✓ Your Answer';
                                                }

                                                return (
                                                    <div key={i} className={`border ${borderColor} ${bgColor} rounded-lg p-3 flex justify-between items-center`}>
                                                        <span>{opt}</span>
                                                        {label && <span className="text-sm font-semibold">{label}</span>}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {userAnswer === null && (
                                            <p className="text-yellow-400 text-sm mt-2">⚠ No answer selected (time ran out)</p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-center gap-4 mt-6">
                            <button
                                onClick={() => setShowReview(false)}
                                className="bg-gray-600 hover:bg-gray-700 px-6 py-2 rounded-lg transition-colors"
                            >
                                Back to Results
                            </button>
                            <button
                                onClick={handleRestart}
                                className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg transition-colors"
                            >
                                Restart Quiz
                            </button>
                            <button
                                onClick={handleExit}
                                className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg transition-colors"
                            >
                                Exit to Start
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="min-h-screen flex items-center justify-center">
                <div
                    className={`w-[90%] sm:w-[50%] md:w-[40%] lg:w-[30%] max-w-2xl text-center bg-gray-800 p-6 rounded-2xl shadow-xl transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                    <div className="py-[40%] px-0">
                        <h2 className="text-2xl font-bold mb-4">Quiz Finished!</h2>
                        <p className="text-lg mb-6">
                            Your Score: {score} / {questions.length}
                        </p>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setShowReview(true)}
                                className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg transition-colors"
                            >
                                Review Answers
                            </button>
                            <button
                                onClick={handleRestart}
                                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
                            >
                                Restart Quiz
                            </button>
                            <button
                                onClick={handleExit}
                                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
                            >
                                Exit to Start
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full sm:w-[90%] md:w-[80%] lg:max-w-[50%] flex items-center justify-center mx-auto">
            <div
                className={`bg-gray-800 p-6 w-full rounded-2xl shadow-xl transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                {isTransitioning ? (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="mt-4 text-gray-400">Loading next question...</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-center font-semibold mb-4">
                            Question {current + 1} of {questions.length}
                        </h2>
                        <p className="mb-6 text-lg">{question.question}</p>

                        <div className="space-y-3">
                            {question.options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleOptionClick(i)}
                                    className={`block w-full text-left px-4 py-2 rounded-lg border transition-all ${
                                        selected === i
                                            ? "bg-blue-500 border-blue-400"
                                            : "border-gray-600 hover:bg-gray-700"
                                    }`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <span className="text-sm text-gray-400">Time left: {timeLeft}s</span>
                            <button
                                onClick={handleNext}
                                disabled={selected === null}
                                className={`px-4 py-2 rounded-lg transition-colors ${
                                    selected === null
                                        ? "bg-gray-600 cursor-not-allowed"
                                        : "bg-green-500 hover:bg-green-600"
                                }`}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
