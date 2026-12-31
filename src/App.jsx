import { useState } from 'react'
import { motion } from 'framer-motion'
import LandingPage from './components/LandingPage'
import HomePage from './components/HomePage'
import ModuleDetail from './components/ModuleDetail'
import QuizMode from './components/QuizMode'
import { BookOpen, Home, Globe, Zap } from 'lucide-react'
import { useAppContext } from './context/AppContext'

function App() {
  const [currentPage, setCurrentPage] = useState('landing') // 'landing', 'home', 'module'
  const [selectedModule, setSelectedModule] = useState(null)
  const { language, mode, toggleLanguage, toggleMode } = useAppContext()

  const handleGetStarted = () => {
    setCurrentPage('home')
  }

  const handleModuleClick = (moduleId) => {
    setSelectedModule(moduleId)
    setCurrentPage('module')
  }

  const handleBack = () => {
    setCurrentPage('home')
    setSelectedModule(null)
  }

  const handleLogoClick = () => {
    setCurrentPage('landing')
  }

  if (currentPage === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-bg">
      {/* HEADER - Mandatory */}
      <header className="bg-black-dark text-white py-4 px-6 shadow-md">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-4">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              onClick={handleLogoClick}
              className="flex items-center gap-3 cursor-pointer"
            >
              <BookOpen size={28} />
              <h1 className="text-2xl font-bold">Syllabus Based Learning</h1>
            </motion.div>
            {currentPage === 'module' && (
              <button 
                onClick={handleBack}
                className="p-2 hover:bg-dark-orange rounded-lg transition flex items-center gap-2"
              >
                <Home size={24} />
                <span className="text-sm">Back</span>
              </button>
            )}
          </div>

          {/* Toggle Controls */}
          <div className="flex gap-4 flex-wrap">
            {/* Language Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-light-orange text-black-dark font-medium hover:bg-dark-orange hover:text-white transition text-sm"
            >
              <Globe size={18} />
              {language === 'english' ? 'English' : 'తెలుగు'}
            </motion.button>

            {/* Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMode}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-light-orange text-black-dark font-medium hover:bg-dark-orange hover:text-white transition text-sm"
            >
              <Zap size={18} />
              {mode === 'practice' ? (language === 'english' ? 'Practice' : 'సాధన') : (language === 'english' ? 'Quiz' : 'క్విజ్')}
            </motion.button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          {currentPage === 'home' ? (
            <HomePage onModuleClick={handleModuleClick} />
          ) : mode === 'practice' ? (
            <ModuleDetail moduleId={selectedModule} onBack={handleBack} />
          ) : (
            <QuizMode moduleId={selectedModule} onBack={handleBack} />
          )}
        </div>
      </main>

      {/* FOOTER - Mandatory */}
      <footer className="bg-black-dark text-white py-6 px-6 mt-auto border-t-2 border-dark-orange">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © 2024 Anatomy & Physiology Syllabus-Based Learning
          </p>
          <p className="text-xs text-gray-500 mt-2">
            90 Questions | 5 Sections | {language === 'english' ? 'English & Telugu' : 'ఆంగ్లం మరియు తెలుగు'}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
