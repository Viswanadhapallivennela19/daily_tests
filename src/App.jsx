import { useState } from 'react'
import { motion } from 'framer-motion'
import HomePage from './components/HomePage'
import ModuleDetail from './components/ModuleDetail'
import { BookOpen, Home } from 'lucide-react'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedModule, setSelectedModule] = useState(null)

  const handleModuleClick = (moduleId) => {
    setSelectedModule(moduleId)
    setCurrentPage('module')
  }

  const handleBack = () => {
    setCurrentPage('home')
    setSelectedModule(null)
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-gray">
      {/* HEADER - Mandatory */}
      <header className="bg-black text-white py-4 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen size={28} />
            <div>
              <h1 className="text-2xl font-bold">Anatomy & Physiology</h1>
              <p className="text-sm text-gray-300">Syllabus-Based Learning</p>
            </div>
          </div>
          {currentPage === 'module' && (
            <button 
              onClick={handleBack}
              className="p-2 hover:bg-gray-800 rounded-lg transition flex items-center gap-2"
            >
              <Home size={24} />
              <span className="text-sm">Back</span>
            </button>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          {currentPage === 'home' ? (
            <HomePage onModuleClick={handleModuleClick} />
          ) : (
            <ModuleDetail moduleId={selectedModule} onBack={handleBack} />
          )}
        </div>
      </main>

      {/* FOOTER - Mandatory */}
      <footer className="bg-black text-white py-6 px-6 mt-auto">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © 2024 Anatomy & Physiology Syllabus-Based Learning
          </p>
          <p className="text-xs text-gray-500 mt-2">
            16 Modules | 3 Phases | Self-Paced Learning
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
