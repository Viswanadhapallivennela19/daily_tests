// Module 3: Branches of Physiology - MCQs
// 30 Multiple Choice Questions organized by 3 difficulty levels
// Part A: Basic-level MCQs (Q1-10)
// Part B: Medium-level MCQs (Q11-20)
// Part C: Advanced and application-based MCQs (Q21-30)

const module3Questions = [
  // PART A: BASIC-LEVEL MCQs (Questions 61-70 / Module 3 Q1-10)
  {
    id: 61,
    part: "A",
    section: "Basic Concepts",
    text: "What is the study of the functions of the human body called?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Anatomy" },
      { id: "b", text: "Physiology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "b",
    explanation: "Physiology is the branch of biological science that studies how different organs, tissues and systems perform their functions. For example, how the heart pumps blood and how the lungs help in breathing."
  },
  {
    id: 62,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch of Physiology deals with the study of body functions during physical exercise?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Cell Physiology" },
      { id: "b", text: "Exercise Physiology" },
      { id: "c", text: "Neurophysiology" },
      { id: "d", text: "Renal Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Exercise Physiology studies how the human body responds and adapts to physical activities. For example, increased heart rate, breathing rate and energy requirements during running."
  },
  {
    id: 63,
    part: "A",
    section: "Basic Concepts",
    text: "Sports Physiology mainly deals with:",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Study of bones only" },
      { id: "b", text: "Study of body responses during sports activities" },
      { id: "c", text: "Study of body structure only" },
      { id: "d", text: "Study of sports history" }
    ],
    correctAnswer: "b",
    explanation: "Sports Physiology studies how different body systems function during sports and exercise. It helps improve athletic performance, fitness and recovery."
  },
  {
    id: 64,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch of Physiology studies the functioning of the nervous system?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Cardiovascular Physiology" },
      { id: "b", text: "Respiratory Physiology" },
      { id: "c", text: "Neurophysiology" },
      { id: "d", text: "Renal Physiology" }
    ],
    correctAnswer: "c",
    explanation: "Neurophysiology studies how the brain, spinal cord and nerves function. It explains muscle control, coordination, reflex actions and responses during physical activities."
  },
  {
    id: 65,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch studies the functioning of the heart and blood vessels?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Respiratory Physiology" },
      { id: "b", text: "Cardiovascular Physiology" },
      { id: "c", text: "Cell Physiology" },
      { id: "d", text: "Digestive Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Cardiovascular Physiology explains how the heart pumps blood and how blood vessels transport oxygen and nutrients throughout the body."
  },
  {
    id: 66,
    part: "A",
    section: "Basic Concepts",
    text: "The study of the functioning of the respiratory system is called:",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Neurophysiology" },
      { id: "b", text: "Respiratory Physiology" },
      { id: "c", text: "Renal Physiology" },
      { id: "d", text: "Exercise Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Respiratory Physiology studies breathing, oxygen intake, carbon dioxide removal and gas exchange in the lungs."
  },
  {
    id: 67,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch studies the functions of individual cells?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Cell Physiology" },
      { id: "b", text: "Sports Physiology" },
      { id: "c", text: "Cardiovascular Physiology" },
      { id: "d", text: "Environmental Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Cell Physiology explains how cells perform activities such as energy production, nutrient absorption, growth and communication."
  },
  {
    id: 68,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch studies how environmental conditions affect body functions?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "General Physiology" },
      { id: "b", text: "Environmental Physiology" },
      { id: "c", text: "Neurophysiology" },
      { id: "d", text: "Cell Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Environmental Physiology studies the effects of external conditions such as temperature, humidity, altitude and pressure on the human body."
  },
  {
    id: 69,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch deals with the normal functioning of the human body?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Human Physiology" },
      { id: "b", text: "Comparative Anatomy" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "a",
    explanation: "Human Physiology studies the normal functions of different organs and organ systems in the human body."
  },
  {
    id: 70,
    part: "A",
    section: "Basic Concepts",
    text: "Which branch of Physiology deals with the functioning of the kidneys?",
    category: "Branches of Physiology",
    difficulty: "easy",
    options: [
      { id: "a", text: "Neurophysiology" },
      { id: "b", text: "Renal Physiology" },
      { id: "c", text: "Respiratory Physiology" },
      { id: "d", text: "Cardiovascular Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Renal Physiology studies kidney functions, including filtration of blood, removal of waste products and regulation of water and electrolyte balance."
  },

  // PART B: MEDIUM-LEVEL MCQs (Questions 71-80 / Module 3 Q11-20)
  {
    id: 71,
    part: "B",
    section: "Application in Physical Education",
    text: "During running, the heart rate increases to supply more blood to working muscles. Which branch studies this response?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Cell Physiology" },
      { id: "b", text: "Cardiovascular Physiology" },
      { id: "c", text: "Digestive Physiology" },
      { id: "d", text: "Renal Physiology" }
    ],
    correctAnswer: "b",
    explanation: "During exercise, muscles need more oxygen and nutrients. The heart pumps blood faster to meet these requirements. Cardiovascular Physiology studies these changes."
  },
  {
    id: 72,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch helps understand muscle coordination and nervous control during sports?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Neurophysiology" },
      { id: "b", text: "Renal Physiology" },
      { id: "c", text: "Respiratory Physiology" },
      { id: "d", text: "Digestive Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Neurophysiology explains how nerve impulses travel from the nervous system to muscles. This is important for balance, coordination and skilled sports movements."
  },
  {
    id: 73,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch is most useful for understanding oxygen consumption during exercise?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Respiratory Physiology" },
      { id: "b", text: "Cell Physiology" },
      { id: "c", text: "Renal Physiology" },
      { id: "d", text: "Digestive Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Respiratory Physiology studies how oxygen enters the lungs, passes into the blood and reaches working muscles. Oxygen consumption is an important measure of aerobic fitness."
  },
  {
    id: 74,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch studies the body's ability to maintain normal functions in hot and cold conditions?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Environmental Physiology" },
      { id: "b", text: "Neurophysiology" },
      { id: "c", text: "Cell Physiology" },
      { id: "d", text: "General Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Environmental Physiology explains how the body responds to heat and cold. For example, sweating helps cool the body during exercise in hot weather."
  },
  {
    id: 75,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch is directly concerned with improving physical performance through scientific exercise training?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Sports Physiology" },
      { id: "b", text: "Histology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Cytology" }
    ],
    correctAnswer: "a",
    explanation: "Sports Physiology studies the body's responses and adaptations to sports training. It helps coaches plan training programmes to improve strength, endurance and performance."
  },
  {
    id: 76,
    part: "B",
    section: "Application in Physical Education",
    text: "Which of the following is an example of an adaptation to regular endurance training?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Decreased ability to use oxygen" },
      { id: "b", text: "Improved aerobic capacity" },
      { id: "c", text: "Reduced cardiovascular efficiency" },
      { id: "d", text: "Complete loss of muscle activity" }
    ],
    correctAnswer: "b",
    explanation: "Regular endurance training improves the body's ability to take in, transport and use oxygen. It can increase cardiovascular efficiency and improve endurance."
  },
  {
    id: 77,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch of Physiology studies how the digestive system processes food and absorbs nutrients?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Digestive Physiology" },
      { id: "b", text: "Respiratory Physiology" },
      { id: "c", text: "Neurophysiology" },
      { id: "d", text: "Cardiovascular Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Digestive Physiology studies digestion, absorption and movement of food through the digestive tract. Nutrients obtained from food provide energy for physical activities."
  },
  {
    id: 78,
    part: "B",
    section: "Application in Physical Education",
    text: "The study of hormones and their effects on body functions belongs to:",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Endocrine Physiology" },
      { id: "b", text: "Respiratory Physiology" },
      { id: "c", text: "Renal Physiology" },
      { id: "d", text: "Cell Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Endocrine Physiology studies hormone-producing glands and the effects of hormones. Hormones help regulate growth, metabolism, reproduction and other body activities."
  },
  {
    id: 79,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch studies the functioning of muscles during contraction and relaxation?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Muscle Physiology" },
      { id: "b", text: "Renal Physiology" },
      { id: "c", text: "Respiratory Physiology" },
      { id: "d", text: "Environmental Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Muscle Physiology studies how muscles contract, relax and generate force. It is important for understanding strength, speed and muscular endurance."
  },
  {
    id: 80,
    part: "B",
    section: "Application in Physical Education",
    text: "Which branch studies how the body uses energy during physical activity?",
    category: "Branches of Physiology",
    difficulty: "medium",
    options: [
      { id: "a", text: "Exercise Physiology" },
      { id: "b", text: "Surface Anatomy" },
      { id: "c", text: "Comparative Anatomy" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "a",
    explanation: "Exercise Physiology studies energy production and utilization during physical activity, including aerobic and anaerobic energy systems."
  },

  // PART C: ADVANCED AND APPLICATION-BASED MCQs (Questions 81-90 / Module 3 Q21-30)
  {
    id: 81,
    part: "C",
    section: "Application in Physical Education",
    text: "An athlete's heart rate gradually becomes lower at rest after several months of endurance training. Which branch explains this adaptation?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Cardiovascular Physiology" },
      { id: "b", text: "Digestive Physiology" },
      { id: "c", text: "Renal Physiology" },
      { id: "d", text: "Cell Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Regular endurance training can increase stroke volume, meaning more blood is pumped with each heartbeat. Therefore, the heart may need fewer beats per minute to maintain resting circulation."
  },
  {
    id: 82,
    part: "C",
    section: "Application in Physical Education",
    text: "A player performs continuous running and uses oxygen to produce energy. Which physiological process is mainly involved?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Anaerobic glycolysis only" },
      { id: "b", text: "Aerobic metabolism" },
      { id: "c", text: "Protein digestion" },
      { id: "d", text: "Blood clotting" }
    ],
    correctAnswer: "b",
    explanation: "Aerobic metabolism uses oxygen to break down energy substances and produce ATP. It is particularly important during prolonged activities such as distance running and cycling."
  },
  {
    id: 83,
    part: "C",
    section: "Application in Physical Education",
    text: "A sprinter performs a short, explosive activity requiring rapid energy production. Which energy system is especially important during the initial seconds?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Aerobic system" },
      { id: "b", text: "ATP-PC system" },
      { id: "c", text: "Digestive system" },
      { id: "d", text: "Respiratory system alone" }
    ],
    correctAnswer: "b",
    explanation: "The ATP-PC system provides immediate energy for short, high-intensity activities such as sprint starts, jumping and throwing. It uses stored ATP and phosphocreatine in muscles."
  },
  {
    id: 84,
    part: "C",
    section: "Application in Physical Education",
    text: "A player experiences overheating while playing in hot weather. Which physiological mechanism helps reduce body temperature?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Sweating" },
      { id: "b", text: "Shivering" },
      { id: "c", text: "Reduced skin blood flow" },
      { id: "d", text: "Increased heat production" }
    ],
    correctAnswer: "a",
    explanation: "Sweat evaporates from the skin surface and removes heat from the body. This is an important cooling mechanism during exercise in hot environments."
  },
  {
    id: 85,
    part: "C",
    section: "Application in Physical Education",
    text: "Which branch is most relevant for studying the effect of altitude on oxygen availability and exercise performance?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Environmental Physiology" },
      { id: "b", text: "Digestive Physiology" },
      { id: "c", text: "Cell Physiology only" },
      { id: "d", text: "Renal Physiology only" }
    ],
    correctAnswer: "a",
    explanation: "At high altitudes, the availability of oxygen decreases because atmospheric pressure is lower. Environmental Physiology studies how the body responds to such conditions."
  },
  {
    id: 86,
    part: "C",
    section: "Application in Physical Education",
    text: "A coach wants to understand why an athlete becomes fatigued during repeated high-intensity exercise. Which branch is most useful?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Exercise Physiology" },
      { id: "b", text: "Comparative Anatomy" },
      { id: "c", text: "Cytology" },
      { id: "d", text: "Surface Anatomy" }
    ],
    correctAnswer: "a",
    explanation: "Exercise Physiology studies energy supply, muscular function and fatigue during exercise. It helps identify factors that influence an athlete's ability to maintain performance."
  },
  {
    id: 87,
    part: "C",
    section: "Application in Physical Education",
    text: "Which of the following correctly explains the relationship between Sports Physiology and Exercise Physiology?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Both study only bones." },
      { id: "b", text: "Sports Physiology focuses on sports performance, while Exercise Physiology studies broader body responses and adaptations to exercise." },
      { id: "c", text: "Exercise Physiology studies only the brain." },
      { id: "d", text: "Sports Physiology studies only body structure." }
    ],
    correctAnswer: "b",
    explanation: "Exercise Physiology has a broad focus on responses and adaptations to physical activity. Sports Physiology applies this knowledge particularly to athletic performance and sports training."
  },
  {
    id: 88,
    part: "C",
    section: "Application in Physical Education",
    text: "Which physiological system is primarily responsible for transporting oxygen from the lungs to working muscles?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Digestive system" },
      { id: "b", text: "Cardiovascular system" },
      { id: "c", text: "Skeletal system" },
      { id: "d", text: "Integumentary system" }
    ],
    correctAnswer: "b",
    explanation: "The cardiovascular system transports oxygen-rich blood from the lungs to body tissues. Red blood cells carry most of this oxygen using haemoglobin."
  },
  {
    id: 89,
    part: "C",
    section: "Application in Physical Education",
    text: "Which branch studies how nerve impulses produce muscle responses during physical activities?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Neurophysiology" },
      { id: "b", text: "Renal Physiology" },
      { id: "c", text: "Digestive Physiology" },
      { id: "d", text: "Environmental Physiology" }
    ],
    correctAnswer: "a",
    explanation: "Neurophysiology explains how the nervous system sends signals to muscles. These signals help control movement, reflexes, balance and coordination."
  },
  {
    id: 90,
    part: "C",
    section: "Application in Physical Education",
    text: "Which of the following is the main application of Exercise Physiology for a Physical Education teacher?",
    category: "Branches of Physiology",
    difficulty: "hard",
    options: [
      { id: "a", text: "Designing appropriate exercise and training programmes" },
      { id: "b", text: "Studying ancient sports history" },
      { id: "c", text: "Measuring playground dimensions" },
      { id: "d", text: "Studying only bone names" }
    ],
    correctAnswer: "a",
    explanation: "Exercise Physiology helps teachers understand how students respond to exercise. This knowledge helps select suitable exercise intensity, duration, rest periods and training methods according to fitness levels."
  }
]

export default module3Questions
