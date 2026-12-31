import { motion } from 'framer-motion'
import { BookOpen, Target, TrendingUp, Award, Users, ArrowRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

function LandingPage({ onGetStarted }) {
  const { language, toggleLanguage, mode, toggleMode } = useAppContext()

  const content = {
    english: {
      brand: 'AP DSC Physical Education',
      title: 'Anatomy & Physiology',
      subtitle: 'DSC Physical Education',
      description: 'Practice Questions & Quiz',
      tagline: 'Learn • Practice • Excel',
      cta_quiz: 'Start Quiz',
      cta_practice: 'Start Practice',
      prompt: 'Ready to Test Your Knowledge?',
      prompt_desc: 'Choose a mode and start your practice now!',
      features: [
        { icon: BookOpen, title: 'Complete Syllabus Coverage', desc: '90 curated questions' },
        { icon: Target, title: 'Topic-wise Questions', desc: '5 organized sections' },
        { icon: TrendingUp, title: 'Instant Results', desc: 'Get feedback instantly' },
        { icon: Award, title: 'Track Your Progress', desc: 'Monitor your performance' },
        { icon: Users, title: 'AP DSC Exam Focused', desc: 'Exam-oriented content' },
      ],
      about_title: 'About This Platform',
      about_desc: 'Prepare effectively for AP DSC Physical Education with our well-curated Anatomy & Physiology questions. Practice anytime, anywhere and boost your exam confidence!',
      about_btn: 'Know More',
      support_title: 'Your Practice, Our Support',
      support_items: [
        { icon: '?', title: '500+', desc: 'Questions' },
        { icon: Users, title: '100%', desc: 'Exam Oriented' },
        { icon: TrendingUp, title: 'Track', desc: 'Progress' },
      ],
      footer: 'AP DSC Physical Education | Anatomy & Physiology Practice Hub',
      stay_connected: 'Stay Connected:',
    },
    telugu: {
      brand: 'AP DSC ఫిజికల్ ఎడ్యుకేషన్',
      title: 'శరీర నిర్మాణం & శరీర క్రియలు',
      subtitle: 'DSC ఫిజికల్ ఎడ్యుకేషన్',
      description: 'సాధన ప్రశ్నలు & క్విజ్',
      tagline: 'నేర్చుకో • సాధన చేయి • ఆధిపత్యం చెయ్యి',
      cta_quiz: 'క్విజ్ ప్రారంభించండి',
      cta_practice: 'సాధన ప్రారంభించండి',
      prompt: 'మీ జ్ఞానాన్ని పరీక్షించడానికి సిద్ధమైనారా?',
      prompt_desc: 'మోడ్‌ను ఎంచుకోండి మరియు ఇప్పుడే సాధన ప్రారంభించండి!',
      features: [
        { icon: BookOpen, title: 'సంపూర్ణ సిలబస్ కవరేజ్', desc: '90 సంసిద్ధ ప్రశ్నలు' },
        { icon: Target, title: 'విషయ-వారీ ప్రశ్నలు', desc: '5 సంఘటిత విభాగాలు' },
        { icon: TrendingUp, title: 'తక్షణ ఫలితాలు', desc: 'తక్షణంగా ప్రతిస్పందన పొందండి' },
        { icon: Award, title: 'ఆपনత్వ ట్రాక్ చేయండి', desc: 'పనితీరు పర్యవేక్షించండి' },
        { icon: Users, title: 'AP DSC పరీక్ష ఫోకస్డ్', desc: 'పరీక్ష-ఆధారిత కంటెంట్' },
      ],
      about_title: 'ఈ ప్లాట్‌ఫర్మ్ గురించి',
      about_desc: 'AP DSC ఫిజికల్ ఎడ్యుకేషన్‌కు మా సంసిద్ధ శరీర నిర్మాణం & శరీర క్రియల ప్రశ్నలతో సమర్థవంతంగా సిద్ధమయ్యండి. ఎప్పుడైనా, ఎక్కడైనా సాధన చేయండి మరియు మీ పరీక్ష విశ్వాసాన్ని పెంచండి!',
      about_btn: 'మరిన్ని తెలుసుకోండి',
      support_title: 'మీ సాధన, మా సపోర్ట్',
      support_items: [
        { icon: '?', title: '500+', desc: 'ప్రశ్నలు' },
        { icon: Users, title: '100%', desc: 'పరీక్ష ఆధారిత' },
        { icon: TrendingUp, title: 'ట్రాక్', desc: 'ప్రగతి' },
      ],
      footer: 'AP DSC ఫిజికల్ ఎడ్యుకేషన్ | శరీర నిర్మాణం & శరీర క్రియల సాధన హబ్',
      stay_connected: 'సংযుక్తంగా ఉండండి:',
    }
  }

  const t = language === 'english' ? content.english : content.telugu

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Navigation */}
      <nav className="bg-black-dark text-white py-4 px-6 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen size={28} className="text-dark-orange" />
            <div>
              <h1 className="text-lg font-bold">{t.brand}</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={toggleLanguage}
              className="px-4 py-2 rounded-full bg-light-orange text-black-dark font-medium hover:bg-dark-orange hover:text-white transition text-sm"
            >
              {language === 'english' ? 'English' : 'తెలుగు'}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black-dark via-dark-gray to-black-dark text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-96 h-96 bg-dark-orange rounded-full blur-3xl -top-20 -right-20"></div>
          <div className="absolute w-96 h-96 bg-dark-orange rounded-full blur-3xl -bottom-20 -left-20"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                <span>{t.title}</span>
                <br />
                <span className="text-dark-orange">{t.subtitle}</span>
              </h2>
              <p className="text-xl text-gray-300 mb-4">{t.description}</p>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-1 h-8 bg-dark-orange"></div>
                <p className="text-lg font-semibold">{t.tagline}</p>
              </div>

              {/* Mode & Language Toggle */}
              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={toggleLanguage}
                  className="px-6 py-3 rounded-full bg-white text-black-dark font-semibold flex items-center gap-2 hover:shadow-lg transition"
                >
                  🌐 {language === 'english' ? 'English' : 'తెలుగు'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={toggleMode}
                  className={`px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition ${
                    mode === 'quiz'
                      ? 'bg-dark-orange text-white'
                      : 'bg-dark-gray text-white hover:bg-dark-orange'
                  }`}
                >
                  🏆 {mode === 'quiz' ? t.cta_quiz : t.cta_practice}
                </motion.button>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-dark-orange text-white font-bold rounded-lg flex items-center gap-2 hover:shadow-lg transition text-lg"
                >
                  🏆 {t.cta_quiz}
                  <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-black-dark border-2 border-dark-orange text-white font-bold rounded-lg flex items-center gap-2 hover:bg-dark-orange transition text-lg"
                >
                  ✏️ {t.cta_practice}
                  <ArrowRight size={20} />
                </motion.button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="bg-gradient-to-br from-dark-orange to-dark-orange/50 rounded-2xl p-8 text-center">
                <div className="text-7xl mb-4">🫀</div>
                <p className="text-white font-bold text-xl">Anatomy & Physiology</p>
                <p className="text-gray-300 mt-4">Master the concepts with 90 expert-curated questions</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-6xl text-center"
            >
              📋
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-black-dark mb-4">{t.prompt}</h3>
              <p className="text-dark-gray mb-6 text-lg">{t.prompt_desc}</p>
              <div className="flex gap-4 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={onGetStarted}
                  className="px-8 py-3 bg-dark-orange text-white font-bold rounded-lg flex items-center gap-2 hover:shadow-lg transition"
                >
                  🏆 {t.cta_quiz}
                  <ArrowRight size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={onGetStarted}
                  className="px-8 py-3 bg-black-dark text-white font-bold rounded-lg flex items-center gap-2 hover:bg-dark-gray transition"
                >
                  ✏️ {t.cta_practice}
                  <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-light-bg">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl font-bold text-black-dark mb-4">Why Choose Us?</h3>
            <div className="w-16 h-1 bg-dark-orange mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {t.features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="card p-6 text-center hover:shadow-card-hover transition"
                >
                  <div className="flex justify-center mb-4">
                    <Icon size={40} className="text-dark-orange" />
                  </div>
                  <h4 className="font-bold text-black-dark mb-2">{feature.title}</h4>
                  <p className="text-dark-gray text-sm">{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-black-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-dark-gray rounded-2xl p-12"
            >
              <h4 className="text-3xl font-bold mb-4">{t.about_title}</h4>
              <p className="text-gray-300 mb-8 leading-relaxed">{t.about_desc}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-dark-orange text-white font-bold rounded-lg hover:shadow-lg transition flex items-center gap-2"
              >
                {t.about_btn}
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-6xl text-center"
            >
              🧘
            </motion.div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 px-6 bg-light-bg">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl font-bold text-black-dark mb-4">{t.support_title}</h3>
            <div className="w-16 h-1 bg-dark-orange mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.support_items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card p-8 text-center bg-white border-t-4 border-dark-orange hover:shadow-card-hover transition"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-3xl font-bold text-dark-orange mb-2">{item.title}</h4>
                <p className="text-dark-gray">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black-dark text-white py-12 px-6 border-t-4 border-dark-orange">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 text-lg">📚 {t.brand}</h4>
              <p className="text-gray-400">Master Anatomy & Physiology for AP DSC exams</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400">{t.footer}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 mb-4">{t.stay_connected}</p>
              <div className="flex justify-end gap-3">
                <a href="#" className="text-2xl hover:text-dark-orange transition">📺</a>
                <a href="#" className="text-2xl hover:text-dark-orange transition">✈️</a>
                <a href="#" className="text-2xl hover:text-dark-orange transition">📧</a>
              </div>
            </div>
          </div>
          <div className="border-t border-dark-gray pt-8 text-center text-gray-400">
            <p>&copy; 2024 AP DSC Physical Education. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
