import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import module1Questions from '../data/module1-questions'
import module2Questions from '../data/module2-questions'
import module3Questions from '../data/module3-questions'
import module1TeluguQuestions from '../data/module1-questions-telugu'
import module2TeluguQuestions from '../data/module2-questions-telugu'
import module3TeluguQuestions from '../data/module3-questions-telugu'

function QuizMode({ moduleId, onBack }) {
  const { language } = useAppContext()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState({})
  const [loading, setLoading] = useState(true)

  const moduleData = {
    1: { english: module1Questions, telugu: module1TeluguQuestions },
    2: { english: module2Questions, telugu: module2TeluguQuestions },
    3: { english: module3Questions, telugu: module3TeluguQuestions },
  }

  const currentQuestions = moduleData[moduleId]?.[language] || []

  const modules = [
    { id: 1, title: 'Introduction to Anatomy and Physiology', title_te: 'శరీర నిర్మాణ మరియు శరీర క్రియల పరిచయం', phase: 'Phase 1' },
    { id: 2, title: 'Cell and Tissues', title_te: 'కణం మరియు కణజాలాలు', phase: 'Phase 1' },
    { id: 3, title: 'Skeletal System', title_te: 'కండర వ్యవస్థ', phase: 'Phase 1' },
  ]

  const currentModule = modules[moduleId - 1]
  const currentQuestion = currentQuestions[currentQuestionIndex]
  const answeredCount = Object.keys(answers).length

  useEffect(() => {
    setLoading(false)
  }, [moduleId, language])

  if (loading || !currentQuestion) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="card p-8 w-full">
          <div className="animate-spin h-12 w-12 border-4 border-dark-orange border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    )
  }

  const handleSelectAnswer = (optionId) => {
    if (!submitted[currentQuestion.id]) {
      setAnswers({
        ...answers,
        [currentQuestion.id]: optionId,
      })
      setSubmitted({
        ...submitted,
        [currentQuestion.id]: true,
      })
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const isAnswered = !!answers[currentQuestion.id]
  const isCorrect = answers[currentQuestion.id] === currentQuestion.correctAnswer
  const correctCount = Object.keys(answers).filter(
    qId => answers[qId] === currentQuestions.find(q => q.id === parseInt(qId))?.correctAnswer
  ).length

  const moduleTitle = language === 'english' ? currentModule.title : currentModule.title_te
  const languageLabel = language === 'english' ? 'English' : 'తెలుగు'

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 bg-light-orange border border-light-orange"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-dark-gray font-medium mb-1">{language === 'english' ? 'Quiz Mode' : 'క్విజ్ మోడ్'} | {languageLabel}</p>
            <h2 className="text-2xl font-bold text-black-dark">{moduleTitle}</h2>
          </div>
          <div className="text-right">
            <p className="text-dark-gray text-sm font-medium">
              {currentQuestionIndex + 1} {language === 'english' ? 'of' : 'లో'} {currentQuestions.length}
            </p>
            <div className="mt-2 w-32 bg-light-bg rounded-full h-2.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-dark-orange rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Question */}
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="card p-6"
      >
        <div className="mb-6">
          <span className="font-bold text-dark-orange text-sm bg-light-bg px-3 py-1 rounded">
            Q{currentQuestion.id}
          </span>
          <p className="text-black-dark font-medium text-lg mt-3">{currentQuestion.text}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = answers[currentQuestion.id] === option.id
            const isCorrectAnswer = option.id === currentQuestion.correctAnswer

            return (
              <motion.button
                key={`opt-${idx}`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectAnswer(option.id)}
                disabled={submitted[currentQuestion.id]}
                className={`w-full p-4 rounded border text-left text-sm transition disabled:cursor-not-allowed ${
                  isSelected
                    ? isCorrect
                      ? 'border-green-600 bg-green-50'
                      : 'border-dark-orange bg-red-50'
                    : isAnswered && isCorrectAnswer
                    ? 'border-green-600 bg-green-50'
                    : 'border-light-orange hover:border-dark-orange hover:bg-light-bg'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`font-bold text-xs px-2 py-1 rounded flex-shrink-0 ${
                      isSelected
                        ? isCorrect
                          ? 'bg-green-200 text-green-700'
                          : 'bg-dark-orange text-white'
                        : isAnswered && isCorrectAnswer
                        ? 'bg-green-200 text-green-700'
                        : 'bg-light-bg text-black-dark'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 text-black-dark">{option.text}</span>
                  {isCorrectAnswer && isAnswered && <Check size={18} className="text-green-600 flex-shrink-0" />}
                  {isSelected && !isCorrectAnswer && isAnswered && <X size={18} className="text-dark-orange flex-shrink-0" />}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {isAnswered && currentQuestion.explanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-3 rounded bg-light-bg border border-light-orange text-xs"
            >
              <p className="text-black-dark font-semibold mb-1">
                {language === 'english' ? 'Explanation:' : 'వివరణ:'}
              </p>
              <p className="text-black-dark">{currentQuestion.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card p-4 bg-light-orange border border-light-orange text-center"
      >
        <p className="text-black-dark text-sm font-medium">
          {language === 'english' ? 'Score:' : 'స్కోర్:'} {correctCount} / {Object.keys(answers).length}
        </p>
      </motion.div>

      {/* Navigation */}
      <div className="flex gap-3">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="flex-1 btn btn-secondary btn-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} />
          {language === 'english' ? 'Previous' : 'మునుపటిది'}
        </button>
        <button
          onClick={handleNext}
          disabled={currentQuestionIndex === currentQuestions.length - 1}
          className="flex-1 btn btn-primary btn-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {language === 'english' ? 'Next' : 'తర్వాత'}
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="w-full btn btn-secondary btn-md"
      >
        {language === 'english' ? 'Back to Home' : 'హోమ్‌కు తిరిగి వెళ్లు'}
      </button>
    </div>
  )
}

export default QuizMode
