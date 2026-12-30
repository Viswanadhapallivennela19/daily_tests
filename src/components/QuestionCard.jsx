import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react'

function QuestionCard({ 
  question, 
  isAnswered, 
  selectedAnswer, 
  onSelectAnswer, 
  isTestMode,
  showCorrectAnswer = false 
}) {
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'easy':
        return 'bg-success-50 text-success-700 border-success-200'
      case 'medium':
        return 'bg-warning-50 text-warning-700 border-warning-200'
      case 'hard':
        return 'bg-danger-50 text-danger-700 border-danger-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const getDifficultyBgColor = (difficulty) => {
    switch(difficulty) {
      case 'easy':
        return 'bg-success-100'
      case 'medium':
        return 'bg-warning-100'
      case 'hard':
        return 'bg-danger-100'
      default:
        return 'bg-gray-100'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card p-6 md:p-8"
    >
      {/* Header with badges */}
      <div className="mb-6 pb-4 border-b border-gray-100">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
            {question.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Question text */}
      <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6 leading-relaxed">
        {question.text}
      </h3>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option.id
          const isCorrect = option.id === question.correctAnswer
          
          let optionClasses = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200"
          
          if (isAnswered || !isTestMode) {
            if (isCorrect && showCorrectAnswer) {
              optionClasses += " border-success-500 bg-success-50"
            } else if (isSelected && !isCorrect && showCorrectAnswer) {
              optionClasses += " border-danger-500 bg-danger-50"
            } else {
              optionClasses += " border-gray-200 bg-gray-50"
            }
          } else if (isSelected) {
            optionClasses += " border-primary-600 bg-primary-50 shadow-md"
          } else {
            optionClasses += " border-gray-200 hover:border-primary-300 hover:bg-primary-50/30 cursor-pointer"
          }

          if (isTestMode && isAnswered) {
            optionClasses += " cursor-not-allowed"
          }

          return (
            <motion.button
              key={option.id}
              whileHover={!isTestMode || !isAnswered ? { x: 4 } : {}}
              whileTap={!isTestMode || !isAnswered ? { scale: 0.98 } : {}}
              className={optionClasses}
              onClick={() => !isTestMode || !isAnswered ? onSelectAnswer(option.id) : null}
              disabled={isTestMode && isAnswered}
            >
              <div className="flex items-start gap-3">
                <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${getDifficultyBgColor(question.difficulty)} text-gray-900`}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="flex-1 text-gray-900 font-medium">{option.text}</span>
                {isCorrect && showCorrectAnswer && (
                  <CheckCircle2 className="flex-shrink-0 w-5 h-5 text-success-600" />
                )}
                {isSelected && !isCorrect && showCorrectAnswer && (
                  <XCircle className="flex-shrink-0 w-5 h-5 text-danger-600" />
                )}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Explanation */}
      {!isTestMode && isAnswered && question.explanation && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200 flex gap-3"
        >
          <Lightbulb className="flex-shrink-0 w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-900 text-sm mb-1">Explanation</p>
            <p className="text-blue-800 text-sm">{question.explanation}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default QuestionCard
