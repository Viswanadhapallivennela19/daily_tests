// Module 1: Introduction to Anatomy and Physiology - MCQs
import module1Questions from './module1-questions.js'

// Module 2: Branches of Anatomy - MCQs
import module2Questions from './module2-questions.js'

// Module 3: Branches of Physiology - MCQs
import module3Questions from './module3-questions.js'

// Sample anatomy and physiology questions
const allQuestions = [
  // MODULE 1 QUESTIONS (30 questions)
  ...module1Questions,
  
  // MODULE 2 QUESTIONS (30 questions)
  ...module2Questions,
  
  // MODULE 3 QUESTIONS (30 questions)
  ...module3Questions,
  
  // ADDITIONAL SAMPLE QUESTIONS (for variety)
  {
    id: 101,
    text: "Which bone is the strongest bone in the human body?",
    category: "Skeletal System",
    difficulty: "easy",
    options: [
      { id: "a", text: "Radius" },
      { id: "b", text: "Femur (thigh bone)" },
      { id: "c", text: "Humerus" },
      { id: "d", text: "Tibia" },
    ],
    correctAnswer: "b",
    explanation: "The femur (thigh bone) is the longest and strongest bone in the human body, capable of supporting the weight of the entire body."
  },
  {
    id: 2,
    text: "What is the primary function of red blood cells?",
    category: "Circulatory System",
    difficulty: "easy",
    options: [
      { id: "a", text: "Fight infections" },
      { id: "b", text: "Transport oxygen" },
      { id: "c", text: "Produce antibodies" },
      { id: "d", text: "Clot blood" },
    ],
    correctAnswer: "b",
    explanation: "Red blood cells contain hemoglobin, which binds to oxygen and transports it throughout the body."
  },
  {
    id: 3,
    text: "How many chambers does the human heart have?",
    category: "Circulatory System",
    difficulty: "easy",
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "3" },
      { id: "c", text: "4" },
      { id: "d", text: "6" },
    ],
    correctAnswer: "c",
    explanation: "The human heart has four chambers: two atria (upper chambers) and two ventricles (lower chambers)."
  },
  {
    id: 4,
    text: "Which enzyme is responsible for breaking down proteins in the stomach?",
    category: "Digestive System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Lipase" },
      { id: "b", text: "Amylase" },
      { id: "c", text: "Pepsin" },
      { id: "d", text: "Trypsin" },
    ],
    correctAnswer: "c",
    explanation: "Pepsin is a digestive enzyme produced in the stomach that breaks down proteins into smaller peptides."
  },
  {
    id: 5,
    text: "What is the name of the protein in blood that carries oxygen?",
    category: "Circulatory System",
    difficulty: "easy",
    options: [
      { id: "a", text: "Myoglobin" },
      { id: "b", text: "Hemoglobin" },
      { id: "c", text: "Albumin" },
      { id: "d", text: "Collagen" },
    ],
    correctAnswer: "b",
    explanation: "Hemoglobin is an iron-containing protein in red blood cells that reversibly binds oxygen."
  },
  {
    id: 6,
    text: "Which gland produces insulin?",
    category: "Endocrine System",
    difficulty: "easy",
    options: [
      { id: "a", text: "Thyroid gland" },
      { id: "b", text: "Pancreas" },
      { id: "c", text: "Pituitary gland" },
      { id: "d", text: "Adrenal gland" },
    ],
    correctAnswer: "b",
    explanation: "The pancreas produces insulin, a hormone that regulates blood glucose levels."
  },
  {
    id: 7,
    text: "What is the smallest bone in the human body?",
    category: "Skeletal System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Stapes" },
      { id: "b", text: "Incus" },
      { id: "c", text: "Malleus" },
      { id: "d", text: "Vomer" },
    ],
    correctAnswer: "a",
    explanation: "The stapes, located in the middle ear, is the smallest bone in the human body, measuring only 3.3mm in length."
  },
  {
    id: 8,
    text: "How many pairs of ribs does the human body have?",
    category: "Skeletal System",
    difficulty: "medium",
    options: [
      { id: "a", text: "10 pairs" },
      { id: "b", text: "11 pairs" },
      { id: "c", text: "12 pairs" },
      { id: "d", text: "13 pairs" },
    ],
    correctAnswer: "c",
    explanation: "The human body typically has 12 pairs of ribs (24 ribs total) that protect the organs in the thoracic cavity."
  },
  {
    id: 9,
    text: "Which hormone is primarily responsible for regulating sleep cycles?",
    category: "Endocrine System",
    difficulty: "hard",
    options: [
      { id: "a", text: "Cortisol" },
      { id: "b", text: "Melatonin" },
      { id: "c", text: "Serotonin" },
      { id: "d", text: "Dopamine" },
    ],
    correctAnswer: "b",
    explanation: "Melatonin is a hormone produced by the pineal gland that regulates the sleep-wake cycle."
  },
  {
    id: 10,
    text: "What is the function of the diaphragm?",
    category: "Respiratory System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Exchange gases in the lungs" },
      { id: "b", text: "Filter air entering the lungs" },
      { id: "c", text: "Control breathing" },
      { id: "d", text: "Warm incoming air" },
    ],
    correctAnswer: "c",
    explanation: "The diaphragm is a muscle that contracts and relaxes to control breathing by changing the volume of the thoracic cavity."
  },
  {
    id: 11,
    text: "How many chromosomes does a human cell typically contain?",
    category: "Cell Biology",
    difficulty: "easy",
    options: [
      { id: "a", text: "23" },
      { id: "b", text: "46" },
      { id: "c", text: "92" },
      { id: "d", text: "12" },
    ],
    correctAnswer: "b",
    explanation: "Human cells contain 46 chromosomes (23 pairs), with 23 inherited from each parent."
  },
  {
    id: 12,
    text: "What is the primary function of lymph nodes?",
    category: "Lymphatic System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Produce red blood cells" },
      { id: "b", text: "Filter pathogens and produce immune cells" },
      { id: "c", text: "Store glucose" },
      { id: "d", text: "Produce hormones" },
    ],
    correctAnswer: "b",
    explanation: "Lymph nodes filter lymphatic fluid and contain immune cells that help fight infections."
  },
  {
    id: 13,
    text: "Which part of the brain is responsible for memory and learning?",
    category: "Nervous System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Cerebellum" },
      { id: "b", text: "Hippocampus" },
      { id: "c", text: "Medulla" },
      { id: "d", text: "Pons" },
    ],
    correctAnswer: "b",
    explanation: "The hippocampus plays a crucial role in memory formation and spatial learning."
  },
  {
    id: 14,
    text: "What is the pH of stomach acid?",
    category: "Digestive System",
    difficulty: "hard",
    options: [
      { id: "a", text: "1.5-3.5" },
      { id: "b", text: "4.5-5.5" },
      { id: "c", text: "7.0-8.0" },
      { id: "d", text: "8.5-10" },
    ],
    correctAnswer: "a",
    explanation: "Stomach acid (gastric acid) has a pH of approximately 1.5 to 3.5, making it highly acidic for digestion."
  },
  {
    id: 15,
    text: "How many muscles does the human face have?",
    category: "Muscular System",
    difficulty: "hard",
    options: [
      { id: "a", text: "23" },
      { id: "b", text: "43" },
      { id: "c", text: "63" },
      { id: "d", text: "83" },
    ],
    correctAnswer: "b",
    explanation: "The human face has approximately 43 muscles, some of which are involved in facial expressions."
  },
  {
    id: 16,
    text: "What is the primary function of the spleen?",
    category: "Lymphatic System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Produce bile" },
      { id: "b", text: "Filter blood and store red blood cells" },
      { id: "c", text: "Regulate temperature" },
      { id: "d", text: "Produce enzymes" },
    ],
    correctAnswer: "b",
    explanation: "The spleen filters blood, removes old red blood cells, and stores blood for emergency use."
  },
  {
    id: 17,
    text: "Which vessels carry blood away from the heart?",
    category: "Circulatory System",
    difficulty: "easy",
    options: [
      { id: "a", text: "Veins" },
      { id: "b", text: "Capillaries" },
      { id: "c", text: "Arteries" },
      { id: "d", text: "Lymphatic vessels" },
    ],
    correctAnswer: "c",
    explanation: "Arteries carry oxygenated blood away from the heart to the rest of the body."
  },
  {
    id: 18,
    text: "What is the name of the fluid that surrounds the brain and spinal cord?",
    category: "Nervous System",
    difficulty: "medium",
    options: [
      { id: "a", text: "Plasma" },
      { id: "b", text: "Cerebrospinal fluid (CSF)" },
      { id: "c", text: "Lymph" },
      { id: "d", text: "Interstitial fluid" },
    ],
    correctAnswer: "b",
    explanation: "Cerebrospinal fluid protects and cushions the brain and spinal cord."
  },
  {
    id: 19,
    text: "Which kidney structure filters waste from the blood?",
    category: "Urinary System",
    difficulty: "hard",
    options: [
      { id: "a", text: "Glomerulus" },
      { id: "b", text: "Loop of Henle" },
      { id: "c", text: "Collecting duct" },
      { id: "d", text: "Renal artery" },
    ],
    correctAnswer: "a",
    explanation: "The glomerulus is a network of capillaries that filters waste products from the blood during urine formation."
  },
  {
    id: 20,
    text: "How many lobes does the right lung have?",
    category: "Respiratory System",
    difficulty: "medium",
    options: [
      { id: "a", text: "1 lobe" },
      { id: "b", text: "2 lobes" },
      { id: "c", text: "3 lobes" },
      { id: "d", text: "4 lobes" },
    ],
    correctAnswer: "c",
    explanation: "The right lung has 3 lobes (superior, middle, and inferior), while the left lung has 2 lobes."
  }
]

/**
 * Get 30 random questions for today (can filter by module)
 * Uses date-based seeding to ensure consistency throughout the day
 * 
 * @param {string} module - Optional module to filter (e.g., 'module1')
 * @returns {array} Array of 30 questions
 */
export function getQuestionsForToday(module = null) {
  // Filter by module if specified
  let questionPool = module 
    ? allQuestions.filter(q => q.id >= 1 && q.id <= 30) // Module 1 is questions 1-30
    : allQuestions

  // Use date as seed for consistent daily questions
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  
  // Simple seeded random shuffle
  const shuffled = [...questionPool].sort((a, b) => {
    const hashA = (seed * a.id) % 100
    const hashB = (seed * b.id) % 100
    return hashA - hashB
  })
  
  // Return first 30
  return shuffled.slice(0, 30)
}

/**
 * Get a random subset of questions (used for practice mode)
 */
export function getRandomQuestions(count = 15) {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export default allQuestions
