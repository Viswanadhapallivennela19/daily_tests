# Anatomy & Physiology Syllabus-Based Learning App

A modern, interactive React-based learning application for anatomy and physiology covering 16 modules organized across 3 phases. Features a clean UI with module navigation, section organization, and comprehensive question practice.

## Overview

This application is designed to help students learn anatomy and physiology systematically through:
- **16 Comprehensive Modules** organized by syllabus
- **3 Learning Phases**: Foundation, Body Systems, and Sports Physiology
- **Expandable Sections** within each module
- **Interactive Questions** with instant feedback
- **Progress Tracking** with accuracy metrics
- **Clean, Responsive Design** with black header/footer

## Features

### Module Organization
- **Phase 1: Foundation (Modules 1-5)**
  - Introduction to Anatomy and Physiology
  - Cell and Tissues
  - Skeletal System
  - Joints
  - Muscular System

- **Phase 2: Body Systems (Modules 6-11)**
  - Blood and Circulatory System
  - Respiratory System
  - Digestive System
  - Nervous System
  - Endocrine System
  - Excretory System

- **Phase 3: Sports Physiology (Modules 12-16)**
  - Exercise Physiology
  - Energy Systems
  - Effects of Exercise on Body Systems
  - Fatigue and Recovery
  - Nutrition and Physiology

### Interactive Learning
- ✅ All 30 questions per module organized by sections
- ✅ Expandable sections for better organization
- ✅ Expandable questions with options
- ✅ Instant feedback with icons (Check/X)
- ✅ Detailed explanations for each question
- ✅ Real-time progress tracking
- ✅ Accuracy percentage calculation

### User Interface
- ✅ **Mandatory Header**: Black background with BookOpen icon, title, and home button
- ✅ **Mandatory Footer**: Black background with copyright and version info
- ✅ **Color Scheme**: Light gray background, black text/header/footer, red-orange accents
- ✅ **Icons Only**: Uses Lucide React icons (no symbols or emojis)
- ✅ **Responsive Design**: Mobile, tablet, and desktop optimized
- ✅ **Smooth Animations**: Framer Motion for fluid transitions

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Viswanadhapallivennela19/daily_tests.git
cd daily_tests
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to: `http://localhost:5173`

## Usage

### Navigating Modules
1. Click module buttons (M1-M16) in the navigation bar
2. Each module displays:
   - Phase designation (Phase 1, 2, or 3)
   - Module title
   - Multiple sections with questions

### Answering Questions
1. Click a section to expand it
2. Click a question to see answer options
3. Click an answer option (A, B, C, D)
4. See immediate feedback with icons
5. View explanation after answering

### Tracking Progress
- **Stats Display**: Shows Total Questions, Answered, and Correct
- **Progress Bar**: Visual indicator of completion
- **Accuracy**: Calculated percentage at bottom

## Project Structure

```
daily-tests/
├── src/
│   ├── components/
│   │   ├── ModuleDisplay.jsx      # Main module display component
│   │   ├── PracticeMode.jsx       # Question display component
│   │   ├── QuestionCard.jsx       # Individual question component
│   │   ├── TestMode.jsx           # Test mode component
│   │   ├── TestContainer.jsx      # Container component
│   │   ├── TestProgress.jsx       # Progress tracking
│   │   └── ResultModal.jsx        # Results display
│   ├── data/
│   │   ├── module1-questions.js   # Module 1 questions (30 Q)
│   │   ├── module2-questions.js   # Module 2 questions (30 Q)
│   │   ├── module3-questions.js   # Module 3 questions (30 Q)
│   │   └── questions.js           # Utility functions
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Tailwind styles
├── public/
│   └── index.html
├── package.json                   # Dependencies
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── vite.config.js                 # Vite configuration
├── INSTRUCTIONS.md                # Setup instructions
├── SYLLABUS.md                    # Detailed syllabus
└── README.md                      # This file
```

## Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Light Gray | #f5f5f5 | Background |
| Black | #000000 | Text, Header, Footer |
| Red-Orange | #ff6b4a | Primary actions, accents |
| Dark Gray | #e0e0e0 | Secondary backgrounds |
| White | #ffffff | Cards |

## Icons Used

| Icon | Purpose |
|------|---------|
| BookOpen | Header icon |
| Home | Home navigation |
| ChevronDown | Expand section/question |
| ChevronUp | Collapse section/question |
| Check | Correct answer indicator |
| X | Incorrect answer indicator |

## Available Scripts

### Development
```bash
npm run dev
```
Starts Vite development server with hot reload.

### Production Build
```bash
npm run build
```
Creates optimized production build in `dist/` folder.

### Preview Build
```bash
npm run preview
```
Preview the production build locally.

## Build Output

- **CSS**: ~3.97 KB (gzipped)
- **JavaScript**: ~91.64 KB (gzipped)
- **Total**: ~95.61 KB (gzipped)
- **Build Time**: ~4-5 seconds

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Learning Features

### Question Organization
- Questions grouped by **sections** within each module
- **30 questions per module** for comprehensive coverage
- Questions organized by **syllabus structure**

### Feedback System
- ✅ Instant feedback on answer selection
- ✅ Visual indicators (Check icon for correct, X for incorrect)
- ✅ Detailed explanations provided after answering
- ✅ Correct answer highlighted for review

### Progress Tracking
- Real-time stats updating
- Progress bar showing completion percentage
- Accuracy percentage calculation
- Module-based progress organization

## Future Enhancements

- [ ] User authentication and profiles
- [ ] Progress persistence across sessions
- [ ] Quiz mode with time limits
- [ ] Performance analytics and reporting
- [ ] Difficulty-based filtering
- [ ] Search functionality
- [ ] Bookmarking/favorites
- [ ] Notes and annotations
- [ ] Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -m 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Author

Created by: Development Team

## Support

For questions, issues, or suggestions:
- Open an GitHub Issue
- Check SYLLABUS.md for detailed module information
- Review INSTRUCTIONS.md for setup help

## Version

**Current Version**: 1.0
**Status**: Active
**Last Updated**: December 30, 2024

---

## Quick Reference

### Module Navigation
```
M1-M5: Phase 1 (Foundation)
M6-M11: Phase 2 (Body Systems)
M12-M16: Phase 3 (Sports Physiology)
```

### Key Concepts
- **Modules**: 16 total organized by syllabus
- **Phases**: 3 progression levels
- **Sections**: Multiple per module for organization
- **Questions**: 30 per module with sections
- **Coverage**: Anatomy, Physiology, Exercise Science

### Tips for Learning
1. Progress through modules sequentially for better understanding
2. Review explanations after each question
3. Use the progress bar to track completion
4. Revisit sections for reinforcement
5. Take breaks between modules for retention

---

**Repository**: https://github.com/Viswanadhapallivennela19/daily_tests
**Created**: December 2024
**Type**: Educational Learning Application
