// All Questions: Introduction to Anatomy and Physiology
// 90 Multiple Choice Questions organized by sections
// This combines all questions from module1, module2, and module3 into sections

import module1Questions from './module1-questions'
import module2Questions from './module2-questions'
import module3Questions from './module3-questions'

const allQuestions = [
  ...module1Questions,
  ...module2Questions,
  ...module3Questions
]

export default allQuestions
