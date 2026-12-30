import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModuleDisplay from './components/ModuleDisplay'
import { BookOpen, Home } from 'lucide-react'

function App() {
  const [selectedModule, setSelectedModule] = useState(1)

  const modules = [
    { id: 1, title: "Module 1: Introduction to Anatomy and Physiology", phase: "Phase 1" },
    { id: 2, title: "Module 2: Cell and Tissues", phase: "Phase 1" },
    { id: 3, title: "Module 3: Skeletal System", phase: "Phase 1" },
    { id: 4, title: "Module 4: Joints", phase: "Phase 1" },
    { id: 5, title: "Module 5: Muscular System", phase: "Phase 1" },
    { id: 6, title: "Module 6: Blood and Circulatory System", phase: "Phase 2" },
    { id: 7, title: "Module 7: Respiratory System", phase: "Phase 2" },
    { id: 8, title: "Module 8: Digestive System", phase: "Phase 2" },
    { id: 9, title: "Module 9: Nervous System", phase: "Phase 2" },
    { id: 10, title: "Module 10: Endocrine System", phase: "Phase 2" },
    { id: 11, title: "Module 11: Excretory System", phase: "Phase 2" },
    { id: 12, title: "Module 12: Exercise Physiology", phase: "Phase 3" },
    { id: 13, title: "Module 13: Energy Systems", phase: "Phase 3" },
    { id: 14, title: "Module 14: Effects of Exercise on Body Systems", phase: "Phase 3" },
    { id: 15, title: "Module 15: Fatigue and Recovery", phase: "Phase 3" },
    { id: 16, title: "Module 16: Nutrition and Physiology", phase: "Phase 3" },
  ]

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
          <button className="p-2 hover:bg-gray-800 rounded-lg transition">
            <Home size={24} />
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Module Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="card p-4 mb-4">
              <p className="text-black font-semibold mb-3">Select Module:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
                {modules.map((module) => (
                  <button
                    key={module.id}
                    onClick={() => setSelectedModule(module.id)}
                    className={`p-2 rounded font-bold text-sm transition ${
                      selectedModule === module.id
                        ? 'bg-red-orange text-white'
                        : 'bg-dark-gray text-black hover:bg-med-gray'
                    }`}
                    title={module.title}
                  >
                    M{module.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Module Info */}
            <div className="card p-4 bg-dark-gray border border-med-gray">
              <p className="text-black font-semibold">{modules[selectedModule - 1].phase}</p>
              <p className="text-black text-lg font-bold">{modules[selectedModule - 1].title}</p>
            </div>
          </motion.div>

          {/* Module Questions Display */}
          <ModuleDisplay moduleId={selectedModule} />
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
