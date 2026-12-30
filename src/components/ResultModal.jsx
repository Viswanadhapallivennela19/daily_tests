import { motion } from 'framer-motion'
import { Trophy, Target, Check, X, ArrowRight } from 'lucide-react'

function ResultModal({ score, correctAnswers, totalQuestions, onContinue }) {
  const passed = score >= 70
  const incorrect = totalQuestions - correctAnswers

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success-600'
    if (score >= 70) return 'text-primary-600'
    if (score >= 50) return 'text-warning-600'
    return 'text-danger-600'
  }

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-success-50'
    if (score >= 70) return 'bg-primary-50'
    if (score >= 50) return 'bg-warning-50'
    return 'bg-danger-50'
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="card w-full max-w-md"
      >
        {/* Header Icon */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-6"
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getScoreBg(score)}`}>
            {passed ? (
              <Trophy className={`w-8 h-8 ${getScoreColor(score)}`} />
            ) : (
              <Target className={`w-8 h-8 ${getScoreColor(score)}`} />
            )}
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          variants={itemVariants}
          className={`text-3xl font-bold text-center mb-2 ${getScoreColor(score)}`}
        >
          {score >= 90 && "Perfect! 🌟"}
          {score >= 70 && score < 90 && "Great Job! 🎯"}
          {score >= 50 && score < 70 && "Good Effort! 📚"}
          {score < 50 && "Keep Going! 💪"}
        </motion.h2>

        {/* Score Display */}
        <motion.div
          variants={itemVariants}
          className={`text-center py-6 px-4 rounded-lg ${getScoreBg(score)} mb-6`}
        >
          <p className="text-sm font-medium text-gray-600 mb-2">Your Score</p>
          <p className={`text-5xl font-bold ${getScoreColor(score)}`}>
            {score}%
          </p>
        </motion.div>

        {/* Results Breakdown */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 gap-4 mb-6"
        >
          <div className="bg-success-50 rounded-lg p-4 border border-success-200">
            <div className="flex items-center gap-2 mb-1">
              <Check className="w-4 h-4 text-success-600" />
              <p className="text-sm font-medium text-gray-600">Correct</p>
            </div>
            <p className="text-2xl font-bold text-success-600">{correctAnswers}</p>
          </div>

          <div className="bg-danger-50 rounded-lg p-4 border border-danger-200">
            <div className="flex items-center gap-2 mb-1">
              <X className="w-4 h-4 text-danger-600" />
              <p className="text-sm font-medium text-gray-600">Incorrect</p>
            </div>
            <p className="text-2xl font-bold text-danger-600">{incorrect}</p>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          variants={itemVariants}
          className={`p-4 rounded-lg mb-6 ${
            passed ? 'bg-primary-50 border border-primary-200' : 'bg-warning-50 border border-warning-200'
          }`}
        >
          <p className={passed ? 'text-primary-700' : 'text-warning-700'}>
            {score >= 90 &&
              "Outstanding performance! You've demonstrated excellent mastery of the material."}
            {score >= 70 && score < 90 &&
              "Great work! You've shown solid understanding. Continue learning to reach perfection."}
            {score >= 50 && score < 70 &&
              "Good effort! Review the explanations for missed questions to improve your knowledge."}
            {score < 50 &&
              "Keep practicing! Focus on the challenging concepts and try again tomorrow."}
          </p>
        </motion.div>

        {/* Button */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full btn btn-lg ${passed ? 'btn-success' : 'btn-primary'} flex items-center justify-center gap-2`}
          onClick={onContinue}
        >
          Continue to Practice Mode
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export default ResultModal
