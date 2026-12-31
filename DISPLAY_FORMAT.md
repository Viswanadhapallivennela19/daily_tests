# Question Display Format: Tab-Triggered Content

## Current Implementation ✅

### Module Display Structure
```
┌─────────────────────────────────────────────────┐
│  Introduction to Anatomy and Physiology         │
│  5 Sections | 90 Questions                      │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  SELECT SECTION:                                │
│  [Basic Concepts] [Branches of Anatomy...]      │ ← Tab Triggers
│  [Body Organization...] [Body Planes...]        │
│  [Application in Physical Education]            │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  STATS (Updates based on selected section)      │
│  Total: 20  |  Answered: 5  |  Correct: 4      │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  QUESTIONS (Shows only from selected section)   │
│                                                 │
│  ▼ Q1: What is anatomy?          [✓ Correct]   │
│    A) The study of structure                   │
│    B) The study of function                    │
│    C) The study of behavior                    │
│    D) The study of disease                     │
│                                                 │
│    Explanation: Anatomy deals with the ...     │
│                                                 │
│  ▼ Q2: Who is the father of...                 │
│  ... (more questions from selected section)   │
│                                                 │
└─────────────────────────────────────────────────┘
```

## Section Distribution

| Section | Count | Questions | Active Tab Style |
|---------|-------|-----------|-----------------|
| Basic Concepts | 20 | Q1-10, 61-70 | Orange bg, white text |
| Branches of Anatomy and Physiology | 35 | Q11-40, 31-60 | Light bg when inactive |
| Body Organization and Basic Terminology | 15 | Q16-20, 71-80 | Light bg when inactive |
| Body Planes and Metabolism | 5 | Q21-25 | Light bg when inactive |
| Application in Physical Education | 15 | Q26-30, 81-90 | Light bg when inactive |

## Interaction Flow

```
1. User views ModuleDetail
   ↓
2. First section selected automatically (Basic Concepts)
   ↓
3. Questions from "Basic Concepts" displayed (20 questions)
   ↓
4. User clicks "Branches of Anatomy..." tab
   ↓
5. UI updates:
   - Tab becomes active (orange background)
   - Previous tab becomes inactive (light background)
   - Stats updated (shows 35 total, 0 answered, 0 correct)
   - Questions refreshed to show 35 questions from that section
   ↓
6. User can expand/collapse questions, select answers
   ↓
7. Click another tab → repeat process
```

## Features

✅ **Tab-based Filtering**: Click section tab → view only that section's questions
✅ **Dynamic Stats**: Total/Answered/Correct counts update per section
✅ **Question Expansion**: Click question to expand and see options
✅ **Answer Tracking**: Answers persist across tab switches
✅ **Visual Feedback**: Icons show if answer is correct/incorrect
✅ **Bilingual Support**: English and Telugu labels
✅ **Smooth Animations**: Tab transitions and question reveals

## Technical Implementation

**Component**: `src/components/ModuleDetail.jsx`
**Data**: `src/data/all-questions.js` (90 questions from 3 modules)
**State Management**: 
- `selectedSection`: Current active tab
- `answers`: User answers per question
- `expandedQuestion`: Currently expanded question

**Rendering**:
1. Group questions by section
2. Create tab button for each unique section
3. On tab click, update `selectedSection`
4. Render only questions matching selected section
