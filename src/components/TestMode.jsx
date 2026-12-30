import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import QuestionCard from './QuestionCard'
import TestProgress from './TestProgress'
import ResultModal from './ResultModal'

function TestMode({ questions, onCompleted }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  const currentQuestion = questions[currentIndex]
  const answered = Object.keys(answers).length

  const handleSelectAnswer = (optionId) => {
    if (!answers[currentQuestion.id]) {
      setAnswers({
        ...answers,
        [currentQuestion.id]: optionId,
      })
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleSubmit = () => {
    let correctCount = 0
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++
      }
    })
    
    const percentage = Math.round((correctCount / questions.length) * 100)
    setScore(percentage)
    setShowResults(true)
  }

  const handleCompleteTest = () => {
    const today = new Date().toDateString()
    localStorage.setItem('testResults_' + today, JSON.stringify({
      score: score,
      timestamp: new Date().toISOString(),
      answers: answers,
    }))
    
    onCompleted()
  }

  if (showResults) {
    return (
      <ResultModal 
        score={score}
        correctAnswers={Object.values(answers).filter((ans, idx) => 
          ans === questions[idx]?.correctAnswer
        ).length}
        totalQuestions={questions.length}
        onContinue={handleCompleteTest}
      />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Progress bar */}
      <TestProgress 
        current={currentIndex + 1}
        total={questions.length}
        answered={answered}
      />

      {/* Question Card */}
      <QuestionCard
        question={currentQuestion}
        isAnswered={!!answers[currentQuestion.id]}
        selectedAnswer={answers[currentQuestion.id]}
        onSelectAnswer={handleSelectAnswer}
        isTestMode={true}
      />

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="card p-4 md:p-6"
      >
        {/* Question Navigator */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-600 mb-3">Question Navigator</p>
          <div className="grid grid-cols-10 gap-2">
            {questions.map((q, idx) => (
              <motion.button
                key={q.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full aspect-square rounded-lg font-semibold text-sm transition-all ${
                  idx === currentIndex
                    ? 'bg-primary-600 text-white shadow-lg ring-2 ring-primary-300'
                    : answers[q.id]
                    ? 'bg-success-500 text-white hover:bg-success-600'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(idx)}
                title={`Question ${idx + 1}`}
              >
                {idx + 1}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Button Controls */}
        <div className="flex gap-3 flex-wrap">
          <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-secondary btn-md flex-1 min-w-max"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </motion.button>

          <div className="flex-1" />

          {currentIndex < questions.length - 1 ? (
            <motion.button
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-md flex-1 min-w-max"
              onClick={handleNext}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-success btn-md flex-1 min-w-max"
              onClick={handleSubmit}
              disabled={answered < questions.length}
            >
              <Send className="w-4 h-4 mr-1" />
              Submit Test
            </motion.button>
          )}
        </div>

        {/* Progress text */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Answered: <span className="font-semibold text-primary-600">{answered}</span> / {questions.length}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default TestMode
