import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Check, X } from 'lucide-react'
import module1Questions from '../data/module1-questions'
import module2Questions from '../data/module2-questions'
import module3Questions from '../data/module3-questions'

function ModuleDisplay({ moduleId }) {
  const [loading, setLoading] = useState(true)
  const [expandedSection, setExpandedSection] = useState(null)
  const [expandedQuestion, setExpandedQuestion] = useState(null)
  const [answers, setAnswers] = useState({})

  const moduleData = {
    1: module1Questions,
    2: module2Questions,
    3: module3Questions,
  }

  const currentQuestions = moduleData[moduleId] || []

  useEffect(() => {
    setLoading(false)
    setExpandedSection(null)
    setExpandedQuestion(null)
    setAnswers({})
  }, [moduleId])

  // Group questions by section
  const sections = {}
  currentQuestions.forEach(q => {
    const section = q.section || 'General'
    if (!sections[section]) {
      sections[section] = []
    }
    sections[section].push(q)
  })

  const handleSelectAnswer = (questionId, optionId) => {
    setAnswers({
      ...answers,
      [questionId]: optionId,
    })
  }

  const toggleSection = (sectionName) => {
    setExpandedSection(expandedSection === sectionName ? null : sectionName)
  }

  const toggleQuestion = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="card p-8 w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin h-12 w-12 border-4 border-red-orange border-t-transparent rounded-full"></div>
            <p className="text-black text-center">Loading module...</p>
          </div>
        </div>
      </div>
    )
  }

  const correctCount = currentQuestions.filter(q => answers[q.id] === q.correctAnswer).length

  return (
    <div className="space-y-4">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-3 gap-4"
      >
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-600 font-medium mb-2">Total Questions</p>
          <p className="text-3xl font-bold text-black">{currentQuestions.length}</p>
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

      {/* Sections with Questions */}
      <div className="space-y-3">
        {Object.entries(sections).map(([sectionName, sectionQuestions], sectionIdx) => {
          const isExpanded = expandedSection === sectionName

          return (
            <motion.div
              key={sectionName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: sectionIdx * 0.05 }}
              className="card"
            >
              {/* Section Header */}
              <motion.button
                onClick={() => toggleSection(sectionName)}
                className="w-full p-4 hover:bg-dark-gray transition-colors text-left font-semibold"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-red-orange font-bold">{sectionQuestions.length} Q</span>
                    <span className="text-black">{sectionName}</span>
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

              {/* Questions in Section */}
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
                      {sectionQuestions.map((question, qIdx) => {
                        const isExpanded = expandedQuestion === question.id
                        const isAnswered = !!answers[question.id]
                        const isCorrect = answers[question.id] === question.correctAnswer

                        return (
                          <motion.div
                            key={`q-${question.id}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: qIdx * 0.02 }}
                            className="bg-light-gray border border-dark-gray rounded"
                          >
                            {/* Question Header */}
                            <motion.button
                              onClick={() => toggleQuestion(question.id)}
                              className="w-full p-3 hover:bg-dark-gray transition-colors text-left"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-bold text-red-orange text-sm">Q{question.id}</span>
                                    {isAnswered && (
                                      <div>
                                        {isCorrect ? (
                                          <Check size={16} className="text-green-600" />
                                        ) : (
                                          <X size={16} className="text-red-orange" />
                                        )}
                                      </div>
                                    )}
                                  </div>
                                  <p className="text-black text-sm font-medium">{question.text}</p>
                                </div>
                                <motion.div
                                  animate={{ rotate: isExpanded ? 180 : 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  {isExpanded ? (
                                    <ChevronUp size={16} className="text-black flex-shrink-0" />
                                  ) : (
                                    <ChevronDown size={16} className="text-black flex-shrink-0" />
                                  )}
                                </motion.div>
                              </div>
                            </motion.button>

                            {/* Answer Options */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="border-t border-dark-gray overflow-hidden bg-white"
                                >
                                  <div className="p-3 space-y-2">
                                    {/* Options */}
                                    {question.options.map((option, optIdx) => {
                                      const isSelected = answers[question.id] === option.id
                                      const isCorrectAnswer = option.id === question.correctAnswer

                                      return (
                                        <motion.button
                                          key={`opt-${question.id}-${optIdx}`}
                                          whileHover={{ x: 2 }}
                                          whileTap={{ scale: 0.98 }}
                                          onClick={() => handleSelectAnswer(question.id, option.id)}
                                          className={`w-full p-2 rounded border text-left text-sm transition ${
                                            isSelected
                                              ? isCorrectAnswer
                                                ? 'border-green-600 bg-green-50'
                                                : 'border-red-orange bg-red-50'
                                              : isAnswered && isCorrectAnswer
                                              ? 'border-green-600 bg-green-50'
                                              : 'border-dark-gray hover:border-red-orange hover:bg-dark-gray'
                                          }`}
                                        >
                                          <div className="flex items-start gap-2">
                                            <span className={`font-bold text-xs px-2 py-0.5 rounded flex-shrink-0 ${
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
                                            <span className="flex-1 text-black">{option.text}</span>
                                            {isCorrectAnswer && isAnswered && (
                                              <Check size={16} className="text-green-600 flex-shrink-0" />
                                            )}
                                            {isSelected && !isCorrectAnswer && isAnswered && (
                                              <X size={16} className="text-red-orange flex-shrink-0" />
                                            )}
                                          </div>
                                        </motion.button>
                                      )
                                    })}

                                    {/* Explanation */}
                                    {isAnswered && question.explanation && (
                                      <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3, delay: 0.1 }}
                                        className="mt-3 p-2 rounded bg-dark-gray border border-med-gray text-xs"
                                      >
                                        <p className="text-black font-semibold mb-1">Explanation:</p>
                                        <p className="text-black">{question.explanation}</p>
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
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="card p-4 bg-dark-gray border border-med-gray mt-6"
      >
        <div className="text-center">
          <p className="text-black mb-2">Progress: {Object.keys(answers).length} of {currentQuestions.length}</p>
          <div className="w-full bg-med-gray rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(Object.keys(answers).length / currentQuestions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-red-orange rounded-full"
            />
          </div>
          <p className="text-black mt-3 text-sm font-semibold">
            Correct: {correctCount} out of {currentQuestions.length}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ModuleDisplay
