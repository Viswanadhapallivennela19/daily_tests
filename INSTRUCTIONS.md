# Anatomy & Physiology Syllabus-Based Learning

## Setup & Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to: `http://localhost:5173`

## Features

- Display all 16 modules organized by syllabus
- 3 Phases: Foundation, Body Systems, Sports Physiology
- Questions grouped by sections within each module
- Expandable section and question cards
- Answer selection with instant feedback
- Progress tracking within each module
- Mandatory header and footer
- Light gray, black, and red-orange color scheme
- React icons only (no symbols)
- Responsive mobile design

## How to Use

### Module Navigation
1. Click module buttons (M1-M16) in the header
2. Each module shows its phase and title
3. Sections expand/collapse for organization
4. Questions expand to show answer options

### Answering Questions
1. Click a question to expand it
2. Click an answer option (A, B, C, D)
3. See immediate feedback (correct/incorrect with icon)
4. View explanation after answering
5. Progress updates in real-time

### Tracking Progress
- Stats show: Total Questions, Answered, Correct
- Progress bar shows completion percentage
- Accuracy percentage shown at bottom

## Module Structure

### Phase 1: Foundation (Modules 1-5)
- Module 1: Introduction to Anatomy and Physiology
- Module 2: Cell and Tissues
- Module 3: Skeletal System
- Module 4: Joints
- Module 5: Muscular System

### Phase 2: Body Systems (Modules 6-11)
- Module 6: Blood and Circulatory System
- Module 7: Respiratory System
- Module 8: Digestive System
- Module 9: Nervous System
- Module 10: Endocrine System
- Module 11: Excretory System

### Phase 3: Sports Physiology (Modules 12-16)
- Module 12: Exercise Physiology
- Module 13: Energy Systems
- Module 14: Effects of Exercise on Body Systems
- Module 15: Fatigue and Recovery
- Module 16: Nutrition and Physiology

## Color Scheme
- **Background**: Light gray (#f5f5f5)
- **Primary Actions**: Red-orange (#ff6b4a)
- **Text**: Black (#000000)
- **Header/Footer**: Black
- **Cards**: White with gray borders

## Icons Used (Lucide React)
- BookOpen: Header icon
- Home: Home button
- ChevronDown/ChevronUp: Expand/collapse
- Check: Correct answer
- X: Incorrect answer

## Build for Production
```bash
npm run build
```

Output: `dist/` folder ready to deploy

## Technologies
- React 18
- Vite
- Tailwind CSS
- Framer Motion (smooth animations)
- Lucide React (icons only)

## Responsive Design
- Mobile-first design
- Tablets optimized
- Desktop full features
- Smooth transitions
