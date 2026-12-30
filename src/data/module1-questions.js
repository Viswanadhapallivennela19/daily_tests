// Module 1: Introduction to Anatomy and Physiology - MCQs
// 30 Multiple Choice Questions organized by 5 sections

const module1Questions = [
  // SECTION 1: BASIC CONCEPTS (Questions 1-10)
  {
    id: 1,
    section: "Basic Concepts",
    text: "What is the scientific study of the structure of the human body called?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Physiology" },
      { id: "b", text: "Anatomy" },
      { id: "c", text: "Psychology" },
      { id: "d", text: "Kinesiology" }
    ],
    correctAnswer: "b",
    explanation: "Anatomy deals with the structure, shape, size and location of different body parts. For example, studying the structure of bones, muscles, heart and lungs is called Anatomy."
  },
  {
    id: 2,
    section: "Basic Concepts",
    text: "The study of the functions of different organs of the human body is called:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Anatomy" },
      { id: "b", text: "Histology" },
      { id: "c", text: "Physiology" },
      { id: "d", text: "Osteology" }
    ],
    correctAnswer: "c",
    explanation: "Physiology explains how different organs work. For example, how the heart pumps blood and how the lungs help in breathing."
  },
  {
    id: 3,
    section: "Basic Concepts",
    text: "Who is known as the Father of Modern Anatomy?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "William Harvey" },
      { id: "b", text: "Aristotle" },
      { id: "c", text: "Andreas Vesalius" },
      { id: "d", text: "Hippocrates" }
    ],
    correctAnswer: "c",
    explanation: "Andreas Vesalius is known as the Father of Modern Anatomy because of his scientific studies and contributions to understanding human body structures."
  },
  {
    id: 4,
    section: "Basic Concepts",
    text: "Who is known as the Father of Physiology?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "William Harvey" },
      { id: "b", text: "Andreas Vesalius" },
      { id: "c", text: "Charles Darwin" },
      { id: "d", text: "Galen" }
    ],
    correctAnswer: "a",
    explanation: "William Harvey is famous for explaining blood circulation and showing how the heart pumps blood throughout the body."
  },
  {
    id: 5,
    section: "Basic Concepts",
    text: "The basic structural and functional unit of the human body is:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Tissue" },
      { id: "b", text: "Organ" },
      { id: "c", text: "Cell" },
      { id: "d", text: "Bone" }
    ],
    correctAnswer: "c",
    explanation: "A cell is the smallest living structural and functional unit of the body. Groups of cells form tissues, tissues form organs and organs form organ systems."
  },
  {
    id: 6,
    section: "Basic Concepts",
    text: "The study of human body movements is called:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Myology" },
      { id: "b", text: "Kinesiology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "b",
    explanation: "Kinesiology is the scientific study of human movement. It helps Physical Education teachers understand movements involved in running, jumping, throwing and other sports activities."
  },
  {
    id: 7,
    section: "Basic Concepts",
    text: "Which branch of science deals with the study of bones?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Myology" },
      { id: "b", text: "Neurology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Cardiology" }
    ],
    correctAnswer: "c",
    explanation: "Osteology is the study of bones and the skeletal system. It helps us understand bone structure, development and functions."
  },
  {
    id: 8,
    section: "Basic Concepts",
    text: "The study of muscles is known as:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Myology" },
      { id: "b", text: "Osteology" },
      { id: "c", text: "Histology" },
      { id: "d", text: "Cytology" }
    ],
    correctAnswer: "a",
    explanation: "Myology deals with the study of muscles, their structure, functions and movements. Muscles help the body perform physical activities."
  },
  {
    id: 9,
    section: "Basic Concepts",
    text: "The study of tissues is called:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Cytology" },
      { id: "b", text: "Histology" },
      { id: "c", text: "Anatomy" },
      { id: "d", text: "Physiology" }
    ],
    correctAnswer: "b",
    explanation: "Histology is the microscopic study of tissues. It explains how groups of similar cells are organized to perform specific functions."
  },
  {
    id: 10,
    section: "Basic Concepts",
    text: "The study of cells is called:",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Cytology" },
      { id: "b", text: "Myology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Arthrology" }
    ],
    correctAnswer: "a",
    explanation: "Cytology is the branch of biology that studies cells, including their structure, functions and components."
  },

  // SECTION 2: BRANCHES OF ANATOMY AND PHYSIOLOGY (Questions 11-15)
  {
    id: 11,
    section: "Branches of Anatomy and Physiology",
    text: "Which branch studies the heart and its functions?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Neurology" },
      { id: "b", text: "Cardiology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Dermatology" }
    ],
    correctAnswer: "b",
    explanation: "Cardiology deals with the study of the heart and its diseases and functions. The heart pumps blood to all parts of the body."
  },
  {
    id: 12,
    section: "Branches of Anatomy and Physiology",
    text: "Which branch studies the nervous system?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Myology" },
      { id: "b", text: "Neurology" },
      { id: "c", text: "Histology" },
      { id: "d", text: "Hematology" }
    ],
    correctAnswer: "b",
    explanation: "Neurology deals with the nervous system, including the brain, spinal cord and nerves. It helps us understand how the body receives and responds to information."
  },
  {
    id: 13,
    section: "Branches of Anatomy and Physiology",
    text: "The study of joints is called:",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Arthrology" },
      { id: "b", text: "Osteology" },
      { id: "c", text: "Myology" },
      { id: "d", text: "Cytology" }
    ],
    correctAnswer: "a",
    explanation: "Arthrology is the study of joints, including their structure, classification and movements. Examples include the knee, shoulder and elbow joints."
  },
  {
    id: 14,
    section: "Branches of Anatomy and Physiology",
    text: "Which branch deals with the study of blood?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Cardiology" },
      { id: "b", text: "Hematology" },
      { id: "c", text: "Neurology" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "b",
    explanation: "Hematology deals with the study of blood, blood cells and blood-forming organs."
  },
  {
    id: 15,
    section: "Branches of Anatomy and Physiology",
    text: "Which branch studies the functioning of the body during exercise?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Exercise Physiology" },
      { id: "b", text: "Cytology" },
      { id: "c", text: "Osteology" },
      { id: "d", text: "Histology" }
    ],
    correctAnswer: "a",
    explanation: "Exercise Physiology explains how the body responds to physical exercise. For example, increased heart rate, increased breathing rate and muscle activity during running."
  },

  // SECTION 3: BODY ORGANIZATION AND BASIC TERMINOLOGY (Questions 16-20)
  {
    id: 16,
    section: "Body Organization and Basic Terminology",
    text: "How many basic types of tissues are found in the human body?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Two" },
      { id: "b", text: "Three" },
      { id: "c", text: "Four" },
      { id: "d", text: "Five" }
    ],
    correctAnswer: "c",
    explanation: "The four basic tissue types are epithelial, connective, muscular and nervous tissue. Each performs a different function."
  },
  {
    id: 17,
    section: "Body Organization and Basic Terminology",
    text: "Which tissue is mainly responsible for body movement?",
    category: "Intro to A&P",
    difficulty: "easy",
    options: [
      { id: "a", text: "Nervous tissue" },
      { id: "b", text: "Muscular tissue" },
      { id: "c", text: "Epithelial tissue" },
      { id: "d", text: "Connective tissue" }
    ],
    correctAnswer: "b",
    explanation: "Muscular tissue contracts and relaxes to produce movement. It helps us walk, run, jump and perform sports activities."
  },
  {
    id: 18,
    section: "Body Organization and Basic Terminology",
    text: "Which of the following is the correct order of body organization?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Organ → Cell → Tissue → System" },
      { id: "b", text: "Cell → Tissue → Organ → Organ system" },
      { id: "c", text: "Tissue → Cell → Organ → System" },
      { id: "d", text: "Cell → Organ → Tissue → System" }
    ],
    correctAnswer: "b",
    explanation: "Similar cells combine to form tissues. Different tissues combine to form organs, and organs work together to form organ systems."
  },
  {
    id: 19,
    section: "Body Organization and Basic Terminology",
    text: "The ability of the body to maintain a stable internal environment is called:",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Metabolism" },
      { id: "b", text: "Homeostasis" },
      { id: "c", text: "Respiration" },
      { id: "d", text: "Circulation" }
    ],
    correctAnswer: "b",
    explanation: "Homeostasis maintains stable internal conditions such as body temperature, blood glucose and water balance, even when external conditions change."
  },
  {
    id: 20,
    section: "Body Organization and Basic Terminology",
    text: "Which of the following is the standard anatomical position?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Standing with palms facing backward" },
      { id: "b", text: "Sitting with hands on knees" },
      { id: "c", text: "Standing straight with palms facing forward" },
      { id: "d", text: "Lying down with arms crossed" }
    ],
    correctAnswer: "c",
    explanation: "In anatomical position, the body stands upright, face looks forward, arms are beside the body, palms face forward and feet point forward."
  },

  // SECTION 4: BODY PLANES AND METABOLISM (Questions 21-25)
  {
    id: 21,
    section: "Body Planes and Metabolism",
    text: "Which plane divides the body into right and left portions?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Transverse plane" },
      { id: "b", text: "Frontal plane" },
      { id: "c", text: "Sagittal plane" },
      { id: "d", text: "Horizontal plane" }
    ],
    correctAnswer: "c",
    explanation: "The sagittal plane divides the body into right and left portions. When it divides the body into equal halves, it is called the midsagittal plane."
  },
  {
    id: 22,
    section: "Body Planes and Metabolism",
    text: "Which plane divides the body into anterior and posterior portions?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Sagittal" },
      { id: "b", text: "Frontal" },
      { id: "c", text: "Transverse" },
      { id: "d", text: "Vertical" }
    ],
    correctAnswer: "b",
    explanation: "The frontal or coronal plane separates the body into front (anterior) and back (posterior) portions."
  },
  {
    id: 23,
    section: "Body Planes and Metabolism",
    text: "Which plane divides the body into upper and lower portions?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Frontal" },
      { id: "b", text: "Sagittal" },
      { id: "c", text: "Transverse" },
      { id: "d", text: "Median" }
    ],
    correctAnswer: "c",
    explanation: "The transverse plane divides the body into superior (upper) and inferior (lower) portions."
  },
  {
    id: 24,
    section: "Body Planes and Metabolism",
    text: "The process of building complex substances from simpler substances is called:",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Catabolism" },
      { id: "b", text: "Anabolism" },
      { id: "c", text: "Digestion" },
      { id: "d", text: "Excretion" }
    ],
    correctAnswer: "b",
    explanation: "Anabolism is the building-up process of metabolism. For example, the body uses amino acids to build proteins required for muscle growth and repair."
  },
  {
    id: 25,
    section: "Body Planes and Metabolism",
    text: "The breakdown of complex substances into simpler substances is called:",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Anabolism" },
      { id: "b", text: "Catabolism" },
      { id: "c", text: "Homeostasis" },
      { id: "d", text: "Growth" }
    ],
    correctAnswer: "b",
    explanation: "Catabolism breaks down complex substances to release energy. For example, the breakdown of glucose helps provide energy for physical activities."
  },

  // SECTION 5: APPLICATION IN PHYSICAL EDUCATION (Questions 26-30)
  {
    id: 26,
    section: "Application in Physical Education",
    text: "Why is the study of Anatomy important for a Physical Education teacher?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "To understand body structure" },
      { id: "b", text: "To understand weather" },
      { id: "c", text: "To study history" },
      { id: "d", text: "To study geography" }
    ],
    correctAnswer: "a",
    explanation: "Anatomy helps Physical Education teachers understand bones, muscles and joints. This knowledge helps them teach correct body movements and prevent injuries."
  },
  {
    id: 27,
    section: "Application in Physical Education",
    text: "Which science helps explain how the heart responds during running?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Anatomy" },
      { id: "b", text: "Exercise Physiology" },
      { id: "c", text: "Histology" },
      { id: "d", text: "Osteology" }
    ],
    correctAnswer: "b",
    explanation: "During running, the heart rate increases to supply more oxygen-rich blood to working muscles. Exercise Physiology studies these changes."
  },
  {
    id: 28,
    section: "Application in Physical Education",
    text: "Which of the following helps prevent sports injuries through proper understanding of body structures?",
    category: "Intro to A&P",
    difficulty: "medium",
    options: [
      { id: "a", text: "Anatomy" },
      { id: "b", text: "Geography" },
      { id: "c", text: "Economics" },
      { id: "d", text: "Sociology" }
    ],
    correctAnswer: "a",
    explanation: "Knowledge of bones, muscles and joints helps teachers understand safe movements, proper exercise techniques and injury prevention."
  },
  {
    id: 29,
    section: "Application in Physical Education",
    text: "Which system controls and coordinates body activities?",
    category: "Intro to A&P",
    difficulty: "hard",
    options: [
      { id: "a", text: "Digestive system" },
      { id: "b", text: "Nervous system" },
      { id: "c", text: "Skeletal system" },
      { id: "d", text: "Respiratory system" }
    ],
    correctAnswer: "b",
    explanation: "The nervous system controls and coordinates body activities through the brain, spinal cord and nerves. It helps maintain balance, coordination and quick responses during sports."
  },
  {
    id: 30,
    section: "Application in Physical Education",
    text: "Which of the following is the main purpose of studying Physiology in sports?",
    category: "Intro to A&P",
    difficulty: "hard",
    options: [
      { id: "a", text: "To study body shape only" },
      { id: "b", text: "To understand body functions during exercise" },
      { id: "c", text: "To study sports history" },
      { id: "d", text: "To study playground construction" }
    ],
    correctAnswer: "b",
    explanation: "Sports Physiology helps us understand how the heart, lungs, muscles and other organs work during exercise. This knowledge helps improve fitness, performance and recovery."
  }
]

export default module1Questions
