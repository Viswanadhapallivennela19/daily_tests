import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Check, X } from 'lucide-react'
import { getQuestionsForToday } from '../data/questions'

function PracticeQuestionsDisplay() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)
  const [answers, setAnswers] = useState({})

  useEffect(() => {
    const dailyQuestions = getQuestionsForToday()
    setQuestions(dailyQuestions)
    setLoading(false)
  }, [])

  const handleSelectAnswer = (questionId, optionId) => {
    setAnswers({
      ...answers,
      [questionId]: optionId,
    })
  }

  const toggleExpanded = (questionId) => {
    setExpandedId(expandedId === questionId ? null : questionId)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="card p-8 w-full max-w-md">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin h-12 w-12 border-4 border-red-orange border-t-transparent rounded-full"></div>
            <p className="text-black text-center">Loading practice questions...</p>
          </div>
        </div>
      </div>
    )
  }

  const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length

  return (
    <div className="space-y-4">
      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-3 gap-4 mb-6"
      >
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-600 font-medium mb-2">Total</p>
          <p className="text-3xl font-bold text-black">{questions.length}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-600 font-medium mb-2">Answered</p>
          <p className="text-3xl font-bold text-red-orange">{Object.keys(answers).length}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-600 font-medium mb-2">Correct</p>
          <p className="text-3xl font-bold text-black">{correctCount}</p>
        </div>
      </motion.div>

      {/* Questions List */}
      <div className="space-y-3">
        {questions.map((question, index) => {
          const uniqueKey = `q-${index}-${question.id}`
          const isExpanded = expandedId === question.id
          const isAnswered = !!answers[question.id]
          const isCorrect = answers[question.id] === question.correctAnswer

          return (
            <motion.div
              key={uniqueKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2, delay: index * 0.02 }}
              className="card"
            >
              {/* Question Header */}
              <motion.button
                onClick={() => toggleExpanded(question.id)}
                className="w-full p-4 hover:bg-dark-gray transition-colors text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-red-orange bg-dark-gray px-3 py-1 rounded text-sm">
                        Q{index + 1}
                      </span>
                      <span className="text-xs font-medium text-black bg-dark-gray px-3 py-1 rounded">
                        {question.category}
                      </span>
                      {isAnswered && (
                        <div className="ml-auto flex items-center gap-1">
                          {isCorrect ? (
                            <Check size={20} className="text-green-600" />
                          ) : (
                            <X size={20} className="text-red-orange" />
                          )}
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-black">{question.text}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isExpanded ? (
                      <ChevronUp size={20} className="text-black" />
                    ) : (
                      <ChevronDown size={20} className="text-black" />
                    )}
                  </motion.div>
                </div>
              </motion.button>

              {/* Question Body - Expandable */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-dark-gray overflow-hidden"
                  >
                    <div className="p-4 space-y-3">
                      {/* Options */}
                      {question.options.map((option, optIdx) => {
                        const optKey = `opt-${question.id}-${optIdx}`
                        const isSelected = answers[question.id] === option.id
                        const isCorrectAnswer = option.id === question.correctAnswer

                        return (
                          <motion.button
                            key={optKey}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSelectAnswer(question.id, option.id)}
                            className={`w-full p-3 rounded border-2 text-left transition-all ${
                              isSelected
                                ? isCorrectAnswer
                                  ? 'border-green-600 bg-green-50'
                                  : 'border-red-orange bg-red-50'
                                : isAnswered && isCorrectAnswer
                                ? 'border-green-600 bg-green-50'
                                : 'border-dark-gray hover:border-red-orange hover:bg-dark-gray'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className={`font-bold text-sm px-2.5 py-1 rounded flex-shrink-0 ${
                                isSelected
                                  ? isCorrectAnswer
                                    ? 'bg-green-200 text-green-700'
                                    : 'bg-red-orange text-white'
                                  : isAnswered && isCorrectAnswer
                                  ? 'bg-green-200 text-green-700'
                                  : 'bg-dark-gray text-black'
                              }`}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="flex-1 text-black font-medium">{option.text}</span>
                              {isCorrectAnswer && isAnswered && (
                                <Check size={20} className="text-green-600 flex-shrink-0" />
                              )}
                              {isSelected && !isCorrectAnswer && isAnswered && (
                                <X size={20} className="text-red-orange flex-shrink-0" />
                              )}
                            </div>
                          </motion.button>
                        )
                      })}

                      {/* Explanation */}
                      {isAnswered && question.explanation && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="mt-4 p-4 rounded bg-dark-gray border border-med-gray"
                        >
                          <p className="text-sm font-semibold text-black mb-2">Explanation:</p>
                          <p className="text-sm text-black leading-relaxed">{question.explanation}</p>
                        </motion.div>
                      )}

                      {/* Answer Status */}
                      {!isAnswered && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="p-3 rounded bg-dark-gray border border-med-gray"
                        >
                          <p className="text-sm text-black text-center">Select an answer to continue</p>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      {/* Summary Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="card p-6 bg-dark-gray border border-med-gray mt-8"
      >
        <div className="text-center">
          <p className="text-black mb-3">Progress: {Object.keys(answers).length} of {questions.length} answered</p>
          <div className="w-full bg-med-gray rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-red-orange rounded-full"
            />
          </div>
          <p className="text-black mt-4 font-semibold">
            Correct: {correctCount} out of {questions.length}
          </p>
          {Object.keys(answers).length === questions.length && (
            <p className="text-green-600 font-bold mt-2">All questions completed!</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default PracticeQuestionsDisplay
