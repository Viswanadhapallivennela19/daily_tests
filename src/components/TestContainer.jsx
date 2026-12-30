import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import TestMode from './TestMode'
import PracticeMode from './PracticeMode'
import { getQuestionsForToday } from '../data/questions'

function TestContainer({ isTestMode, onTestCompleted }) {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const dailyQuestions = getQuestionsForToday()
    setQuestions(dailyQuestions)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="card p-8 w-full max-w-md">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
            <p className="text-gray-600 text-center">Loading today's test...</p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {isTestMode ? (
        <TestMode 
          questions={questions} 
          onCompleted={onTestCompleted}
        />
      ) : (
        <PracticeMode questions={questions} />
      )}
    </motion.div>
  )
}

export default TestContainer
