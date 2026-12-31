import { createContext, useState, useContext } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [language, setLanguage] = useState('english') // 'english' or 'telugu'
  const [mode, setMode] = useState('practice') // 'practice' or 'quiz'

  const toggleLanguage = () => {
    setLanguage(lang => lang === 'english' ? 'telugu' : 'english')
  }

  const toggleMode = () => {
    setMode(m => m === 'practice' ? 'quiz' : 'practice')
  }

  return (
    <AppContext.Provider value={{ language, mode, toggleLanguage, toggleMode }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
