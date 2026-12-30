import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

function TestProgress({ current, total, answered }) {
  const percentage = (answered / total) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card p-6"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-sm text-gray-600 font-medium">Current Question</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{current}</p>
          <p className="text-xs text-gray-500">of {total}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 font-medium">Progress</p>
          <p className="text-2xl font-bold text-success-600 mt-1">{answered}</p>
          <p className="text-xs text-gray-500">answered</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 font-medium">Completion</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{Math.round(percentage)}%</p>
          <p className="text-xs text-gray-500">complete</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
          />
        </div>
        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-500">
            {answered === total && (
              <span className="text-success-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                All questions answered - Ready to submit!
              </span>
            )}
            {answered < total && (
              <span>{total - answered} question{total - answered !== 1 ? 's' : ''} remaining</span>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default TestProgress
