import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Check, X } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import module1Questions from '../data/module1-questions'
import module2Questions from '../data/module2-questions'
import module3Questions from '../data/module3-questions'
import module1TeluguQuestions from '../data/module1-questions-telugu'
import module2TeluguQuestions from '../data/module2-questions-telugu'
import module3TeluguQuestions from '../data/module3-questions-telugu'

function ModuleDetail({ moduleId, onBack }) {
  const { language } = useAppContext()
  const [loading, setLoading] = useState(true)
  const [selectedSection, setSelectedSection] = useState(null)
  const [expandedQuestion, setExpandedQuestion] = useState(null)
  const [answers, setAnswers] = useState({})

  const moduleData = {
    1: { english: module1Questions, telugu: module1TeluguQuestions },
    2: { english: module2Questions, telugu: module2TeluguQuestions },
    3: { english: module3Questions, telugu: module3TeluguQuestions },
  }

  const currentQuestions = moduleData[moduleId]?.[language] || []

  const modules = [
    { id: 1, title: 'Module 1: Introduction to Anatomy and Physiology', phase: 'Phase 1' },
    { id: 2, title: 'Module 2: Cell and Tissues', phase: 'Phase 1' },
    { id: 3, title: 'Module 3: Skeletal System', phase: 'Phase 1' },
    { id: 4, title: 'Module 4: Joints', phase: 'Phase 1' },
    { id: 5, title: 'Module 5: Muscular System', phase: 'Phase 1' },
    { id: 6, title: 'Module 6: Blood and Circulatory System', phase: 'Phase 2' },
    { id: 7, title: 'Module 7: Respiratory System', phase: 'Phase 2' },
    { id: 8, title: 'Module 8: Digestive System', phase: 'Phase 2' },
    { id: 9, title: 'Module 9: Nervous System', phase: 'Phase 2' },
    { id: 10, title: 'Module 10: Endocrine System', phase: 'Phase 2' },
    { id: 11, title: 'Module 11: Excretory System', phase: 'Phase 2' },
    { id: 12, title: 'Module 12: Exercise Physiology', phase: 'Phase 3' },
    { id: 13, title: 'Module 13: Energy Systems', phase: 'Phase 3' },
    { id: 14, title: 'Module 14: Effects of Exercise on Body Systems', phase: 'Phase 3' },
    { id: 15, title: 'Module 15: Fatigue and Recovery', phase: 'Phase 3' },
    { id: 16, title: 'Module 16: Nutrition and Physiology', phase: 'Phase 3' },
  ]

  const currentModule = modules[moduleId - 1]

  useEffect(() => {
    setLoading(false)
    // Set first section as default
    if (currentQuestions.length > 0) {
      const sections = {}
      currentQuestions.forEach(q => {
        const section = q.section || 'General'
        if (!sections[section]) {
          sections[section] = true
        }
      })
      const firstSection = Object.keys(sections)[0]
      setSelectedSection(firstSection)
    }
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

  const sectionNames = Object.keys(sections)
  const selectedQuestions = selectedSection ? sections[selectedSection] : []
  const correctCount = selectedQuestions.filter(q => answers[q.id] === q.correctAnswer).length

  const handleSelectAnswer = (questionId, optionId) => {
    setAnswers({
      ...answers,
      [questionId]: optionId,
    })
  }

  const toggleQuestion = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="card p-8 w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin h-12 w-12 border-4 border-dark-orange border-t-transparent rounded-full"></div>
            <p className="text-black-dark text-center">
              {language === 'english' ? 'Loading module...' : 'మాడ్యూల్‌ను లోడ్ చేస్తోంది...'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (currentQuestions.length === 0) {
    return (
      <div className="space-y-6">
        {/* Module Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 bg-light-orange border border-light-orange"
        >
          <p className="text-sm text-dark-gray font-medium mb-1">{currentModule.phase}</p>
          <h2 className="text-2xl font-bold text-black-dark">{currentModule.title}</h2>
        </motion.div>

        {/* No Data Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8 text-center bg-light-orange border border-light-orange"
        >
          <p className="text-black-dark font-semibold text-lg mb-2">
            {language === 'english' ? 'Module Coming Soon' : 'మాడ్యూల్ త్వరలో వస్తుంది'}
          </p>
          <p className="text-dark-gray">
            {language === 'english' 
              ? 'Questions for this module are being prepared. Please check back soon or select another module.'
              : 'ఈ మాడ్యూల్‌కు ప్రశ్నలు తయారు చేయబడుతున్నాయి. శీఘ్రంలో తిరిగి చూడండి లేదా వేరే మాడ్యూల్‌ను ఎంచుకోండి.'}
          </p>
          <button 
            onClick={onBack}
            className="mt-6 px-6 py-2 bg-dark-orange text-white rounded-lg font-medium hover:opacity-90 transition"
          >
            {language === 'english' ? 'Back to Modules' : 'మాడ్యూల్‌లకు తిరిగి వెళ్లు'}
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 bg-light-orange border border-light-orange"
      >
        <p className="text-sm text-dark-gray font-medium mb-1">{currentModule.phase}</p>
        <h2 className="text-2xl font-bold text-black-dark">{currentModule.title}</h2>
        <p className="text-sm text-dark-gray mt-2">
          {sectionNames.length} {language === 'english' ? 'Sections' : 'విభాగాలు'} | {currentQuestions.length} {language === 'english' ? 'Questions' : 'ప్రశ్నలు'}
        </p>
      </motion.div>

      {/* Section Pills (Tabs) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4"
      >
        <p className="text-black-dark font-semibold mb-3 text-sm">
          {language === 'english' ? 'Select Section:' : 'విభాగాన్ని ఎంచుకోండి:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {sectionNames.map((section, idx) => (
            <motion.button
              key={section}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedSection(section)
                setExpandedQuestion(null)
              }}
              className={`px-4 py-2 rounded-full font-medium text-sm transition ${
                selectedSection === section
                  ? 'bg-dark-orange text-white shadow-md'
                  : 'bg-light-bg text-black-dark hover:bg-light-orange border border-light-orange'
              }`}
            >
              {section}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        <div className="card p-4 text-center">
          <p className="text-sm text-dark-gray font-medium mb-2">
            {language === 'english' ? 'Total' : 'మొత్తం'}
          </p>
          <p className="text-3xl font-bold text-black-dark">{selectedQuestions.length}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-dark-gray font-medium mb-2">
            {language === 'english' ? 'Answered' : 'సమాధానమైనవి'}
          </p>
          <p className="text-3xl font-bold text-dark-orange">
            {selectedQuestions.filter(q => answers[q.id]).length}
          </p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-sm text-dark-gray font-medium mb-2">
            {language === 'english' ? 'Correct' : 'సరైనవి'}
          </p>
          <p className="text-3xl font-bold text-black-dark">{correctCount}</p>
        </div>
      </motion.div>

      {/* Questions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-3"
      >
        {selectedQuestions.map((question, qIdx) => {
          const isExpanded = expandedQuestion === question.id
          const isAnswered = !!answers[question.id]
          const isCorrect = answers[question.id] === question.correctAnswer

          return (
            <motion.div
              key={`q-${question.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: qIdx * 0.03 }}
              className="card"
            >
              {/* Question Header */}
              <motion.button
                onClick={() => toggleQuestion(question.id)}
                className="w-full p-4 hover:bg-light-bg transition-colors text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-dark-orange text-sm bg-light-bg px-2.5 py-1 rounded">
                        Q{question.id}
                      </span>
                      {isAnswered && (
                        <div>
                          {isCorrect ? (
                            <Check size={18} className="text-green-600" />
                          ) : (
                            <X size={18} className="text-dark-orange" />
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-black-dark font-medium">{question.text}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isExpanded ? (
                      <ChevronUp size={20} className="text-black-dark" />
                    ) : (
                      <ChevronDown size={20} className="text-black-dark" />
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
                    className="border-t border-light-orange overflow-hidden bg-white"
                  >
                    <div className="p-4 space-y-2">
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
                            className={`w-full p-3 rounded border text-left text-sm transition ${
                              isSelected
                                ? isCorrectAnswer
                                  ? 'border-green-600 bg-green-50'
                                  : 'border-dark-orange bg-red-50'
                                : isAnswered && isCorrectAnswer
                                ? 'border-green-600 bg-green-50'
                                : 'border-light-orange hover:border-dark-orange hover:bg-light-bg'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span className={`font-bold text-xs px-2 py-0.5 rounded flex-shrink-0 ${
                                isSelected
                                  ? isCorrectAnswer
                                    ? 'bg-green-200 text-green-700'
                                    : 'bg-dark-orange text-white'
                                  : isAnswered && isCorrectAnswer
                                  ? 'bg-green-200 text-green-700'
                                  : 'bg-light-bg text-black-dark'
                              }`}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="flex-1 text-black-dark">{option.text}</span>
                              {isCorrectAnswer && isAnswered && (
                                <Check size={16} className="text-green-600 flex-shrink-0" />
                              )}
                              {isSelected && !isCorrectAnswer && isAnswered && (
                                <X size={16} className="text-dark-orange flex-shrink-0" />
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
                          className="mt-3 p-3 rounded bg-light-bg border border-light-orange text-xs"
                        >
                          <p className="text-black-dark font-semibold mb-1">
                            {language === 'english' ? 'Explanation:' : 'వివరణ:'}
                          </p>
                          <p className="text-black-dark">{question.explanation}</p>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-4 bg-light-orange border border-light-orange"
      >
        <div className="text-center">
          <p className="text-black-dark mb-2">
            {language === 'english' 
              ? `Progress: ${selectedQuestions.filter(q => answers[q.id]).length} of ${selectedQuestions.length}`
              : `ప్రగతి: ${selectedQuestions.filter(q => answers[q.id]).length} లో ${selectedQuestions.length}`}
          </p>
          <div className="w-full bg-light-bg rounded-full h-2.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(selectedQuestions.filter(q => answers[q.id]).length / selectedQuestions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-dark-orange rounded-full"
            />
          </div>
          <p className="text-black-dark mt-3 text-sm font-semibold">
            {language === 'english'
              ? `Correct: ${correctCount} out of ${selectedQuestions.length}`
              : `సరైనవి: ${correctCount} లో ${selectedQuestions.length}`}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ModuleDetail
