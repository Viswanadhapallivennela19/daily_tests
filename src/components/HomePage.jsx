import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

function HomePage({ onModuleClick }) {
  const { language } = useAppContext()

  const module = {
    id: 1,
    title: 'Introduction to Anatomy and Physiology',
    title_te: 'శరీర నిర్మాణ మరియు శరీర క్రియల పరిచయం',
    description: '90 Questions organized by 5 sections',
    description_te: '90 ప్రశ్నలు 5 విభాగాలలో సంఘటిత',
    questions: 90,
    sections: 5,
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-black-dark mb-2">
          {language === 'english' ? 'Introduction to Anatomy & Physiology' : 'శరీర నిర్మాణం మరియు శరీర క్రియల పరిచయం'}
        </h2>
        <p className="text-dark-gray">
          {language === 'english' 
            ? '90 Questions organized by sections - Practice all topics'
            : '90 ప్రశ్నలు విభాగాలు ఆధారంగా సంఘటిత - అన్ని విషయాలను సాధన చేయండి'}
        </p>
      </motion.div>

      {/* Module Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onModuleClick(module.id)}
        className="card p-8 text-left hover:shadow-card-hover transition text-black-dark border-l-4 border-dark-orange cursor-pointer"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <span className="text-sm font-semibold text-dark-orange">
              {language === 'english' ? 'Practice Module' : 'సాధన మాడ్యూల్'}
            </span>
            <h4 className="text-2xl font-bold text-black-dark mt-2">
              {language === 'english' ? module.title : module.title_te}
            </h4>
            <p className="text-dark-gray mt-3">
              {language === 'english' ? module.description : module.description_te}
            </p>
          </div>
          <ChevronRight size={32} className="text-dark-orange flex-shrink-0 mt-2" />
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card p-6 bg-light-orange border border-light-orange"
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-dark-gray font-medium mb-2">{language === 'english' ? 'Total Sections' : 'మొత్తం విభాగాలు'}</p>
            <p className="text-4xl font-bold text-black-dark">{module.sections}</p>
          </div>
          <div>
            <p className="text-dark-gray font-medium mb-2">{language === 'english' ? 'Total Questions' : 'మొత్తం ప్రశ్నలు'}</p>
            <p className="text-4xl font-bold text-dark-orange">{module.questions}</p>
          </div>
          <div>
            <p className="text-dark-gray font-medium mb-2">{language === 'english' ? 'Languages' : 'భాషలు'}</p>
            <p className="text-4xl font-bold text-black-dark">2</p>
          </div>
        </div>
      </motion.div>

      {/* Section Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6 bg-dark-gray border border-dark-gray text-white"
      >
        <h3 className="text-lg font-bold mb-4">
          {language === 'english' ? 'Available Sections:' : 'లభ్యమైన విభాగాలు:'}
        </h3>
        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-light-orange rounded-full"></span>
            <span>{language === 'english' ? 'Basic Concepts' : 'ప్రాథమిక కల్పనలు'}</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-light-orange rounded-full"></span>
            <span>{language === 'english' ? 'Branches of Anatomy and Physiology' : 'శరీర నిర్మాణం మరియు క్రియల శాఖలు'}</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-light-orange rounded-full"></span>
            <span>{language === 'english' ? 'Body Organization and Basic Terminology' : 'శరీర సంస్థ మరియు ప్రాథమిక పరిభాషలు'}</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-light-orange rounded-full"></span>
            <span>{language === 'english' ? 'Body Planes and Metabolism' : 'శరీర సమతలాలు మరియు జీవక్రియ'}</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-light-orange rounded-full"></span>
            <span>{language === 'english' ? 'Application in Physical Education' : 'ఫిజికల్ ఎడ్యుకేషన్‌లో అనువర్తనం'}</span>
          </li>
        </ul>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="card p-6 bg-light-orange border border-light-orange text-center"
      >
        <p className="text-black-dark text-lg font-semibold mb-3">
          {language === 'english' 
            ? 'Click above to start practicing! You can switch between Practice and Quiz modes anytime.'
            : 'సాధన ప్రారంభించడానికి పైన క్లిక్ చేయండి! మీరు ఎప్పుడైనా సాధన మరియు క్విజ్ మోడ్‌ల మధ్య మార్చవచ్చు.'}
        </p>
      </motion.div>
    </div>
  )
}

export default HomePage
