import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

function HomePage({ onModuleClick }) {
  const { language } = useAppContext()

  const phases = [
    {
      name: language === 'english' ? 'Phase 1: Foundation' : 'దశ 1: పునాది',
      name_te: 'దశ 1: పునాది',
      color: 'bg-dark-orange',
      modules: [
        { id: 1, title: 'Introduction to Anatomy and Physiology', title_te: 'శరీర నిర్మాణ మరియు శరీర క్రియల పరిచయం', questions: 30 },
        { id: 2, title: 'Cell and Tissues', title_te: 'కణం మరియు కణజాలాలు', questions: 30 },
        { id: 3, title: 'Skeletal System', title_te: 'కండర వ్యవస్థ', questions: 30 },
        { id: 4, title: 'Joints', title_te: 'సంధులు', questions: 30 },
        { id: 5, title: 'Muscular System', title_te: 'కండర వ్యవస్థ', questions: 30 },
      ]
    },
    {
      name: language === 'english' ? 'Phase 2: Body Systems' : 'దశ 2: శరీర వ్యవస్థలు',
      name_te: 'దశ 2: శరీర వ్యవస్థలు',
      color: 'bg-light-orange',
      modules: [
        { id: 6, title: 'Blood and Circulatory System', title_te: 'రక్తం మరియు సంచార వ్యవస్థ', questions: 30 },
        { id: 7, title: 'Respiratory System', title_te: 'శ్వాస వ్యవస్థ', questions: 30 },
        { id: 8, title: 'Digestive System', title_te: 'జీర్ణ వ్యవస్థ', questions: 30 },
        { id: 9, title: 'Nervous System', title_te: 'నాడీ వ్యవస్థ', questions: 30 },
        { id: 10, title: 'Endocrine System', title_te: 'గ్రంథి వ్యవస్థ', questions: 30 },
        { id: 11, title: 'Excretory System', title_te: 'విసర్జన వ్యవస్థ', questions: 30 },
      ]
    },
    {
      name: language === 'english' ? 'Phase 3: Sports Physiology' : 'దశ 3: క్రీడాఙ్ఘ శరీర క్రియలు',
      name_te: 'దశ 3: క్రీడాఙ్ఘ శరీర క్రియలు',
      color: 'bg-dark-gray',
      modules: [
        { id: 12, title: 'Exercise Physiology', title_te: 'వ్యాయామ శరీర క్రియలు', questions: 30 },
        { id: 13, title: 'Energy Systems', title_te: 'శక్తి వ్యవస్థలు', questions: 30 },
        { id: 14, title: 'Effects of Exercise on Body Systems', title_te: 'శరీర వ్యవస్థలపై వ్యాయామ ప్రభావం', questions: 30 },
        { id: 15, title: 'Fatigue and Recovery', title_te: 'శ్రమ మరియు కోలుకోవటం', questions: 30 },
        { id: 16, title: 'Nutrition and Physiology', title_te: 'పోషణ మరియు శరీర క్రియలు', questions: 30 },
      ]
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-black-dark mb-2">
          {language === 'english' ? 'Learn Anatomy & Physiology' : 'శరీర నిర్మాణం మరియు శరీర క్రియలను నేర్చుకోండి'}
        </h2>
        <p className="text-dark-gray">
          {language === 'english' 
            ? 'Select a module to start practicing questions organized by sections'
            : 'విభాగాలు ఆధారంగా సంఘటిత ప్రశ్నలను సాధన చేయడానికి మాడ్యూల్‌ను ఎంచుకోండి'}
        </p>
      </motion.div>

      {/* Phases with Module Cards */}
      {phases.map((phase, phaseIdx) => (
        <motion.div
          key={phase.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: phaseIdx * 0.1 }}
          className="space-y-4"
        >
          {/* Phase Header */}
          <div className={`card p-4 ${phase.color}`}>
            <h3 className="text-black-dark font-bold text-lg">
              {language === 'english' ? phase.name : phase.name_te}
            </h3>
          </div>

          {/* Module Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phase.modules.map((module, moduleIdx) => (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: phaseIdx * 0.1 + moduleIdx * 0.05 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onModuleClick(module.id)}
                className="card p-6 text-left hover:shadow-card-hover transition text-black-dark border-l-4 border-dark-orange"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-dark-orange">Module {module.id}</span>
                    <h4 className="text-lg font-bold text-black-dark mt-1">
                      {language === 'english' ? module.title : module.title_te}
                    </h4>
                  </div>
                  <ChevronRight size={24} className="text-dark-orange flex-shrink-0" />
                </div>
                <div className="flex items-center gap-2 text-sm text-dark-gray">
                  <span className="bg-light-orange px-3 py-1 rounded">
                    {module.questions} {language === 'english' ? 'Questions' : 'ప్రశ్నలు'}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="card p-6 bg-light-orange border border-light-orange text-center mt-12"
      >
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-dark-gray font-medium mb-1">Total Modules</p>
            <p className="text-3xl font-bold text-black-dark">16</p>
          </div>
          <div>
            <p className="text-dark-gray font-medium mb-1">Total Questions</p>
            <p className="text-3xl font-bold text-dark-orange">480</p>
          </div>
          <div>
            <p className="text-dark-gray font-medium mb-1">Learning Phases</p>
            <p className="text-3xl font-bold text-black-dark">3</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HomePage
