/**
 * QuantumQuiz Application Engine
 * Manages game state, countdown timers, programmatic sound synthesis, and DOM rendering.
 * Optimized for split-pane telemetry layouts, light-theme transitions, and runtime option shuffling.
 */

'use strict';

// ==========================================
// 1. Programmatic Web Audio Sound Synthesizer
// ==========================================
class SoundSynthesizer {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playSuccess() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'sine';

    // C5 (523.25 Hz) -> E5 (659.25 Hz) -> G5 (783.99 Hz)
    osc1.frequency.setValueAtTime(523.25, now);
    osc1.frequency.setValueAtTime(659.25, now + 0.08);
    osc1.frequency.setValueAtTime(783.99, now + 0.16);

    osc2.frequency.setValueAtTime(261.63, now); // C4 support
    osc2.frequency.setValueAtTime(392.00, now + 0.16); // G4 support

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.55);
    osc2.stop(now + 0.55);
  }

  playFailure() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110.0, now); // A2
    osc.frequency.linearRampToValueAtTime(75.0, now + 0.35); // slide down

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  playWarningTick() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, now); // soft high click

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.04, now + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  playCompletion() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // Pleasant major chords arpeggio
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; 
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      const noteTime = now + (index * 0.06);
      gainNode.gain.setValueAtTime(0, noteTime);
      gainNode.gain.linearRampToValueAtTime(0.08, noteTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.6);
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.start(noteTime);
      osc.stop(noteTime + 0.7);
    });
  }
}

// Instantiate Sound Engine
const soundEngine = new SoundSynthesizer();

// ==========================================
// 2. State Management
// ==========================================
const state = {
  originalQuestions: [], 
  filteredQuestions: [], 
  currentIndex: 0,
  score: 0,
  timeLeft: 15,
  timerInterval: null,
  answers: [], 
  hasAnswered: false
};

const MAX_TIME = 15;

// ==========================================
// 3. UI Selectors
// ==========================================
const screens = {
  start: document.getElementById('start-screen'),
  quiz: document.getElementById('quiz-screen'),
  results: document.getElementById('results-screen')
};

const elements = {
  // Start Screen Elements
  categorySelect: document.getElementById('category-select'),
  difficultySelect: document.getElementById('difficulty-select'),
  startQuizBtn: document.getElementById('start-quiz-btn'),
  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  soundOnIcon: document.getElementById('sound-on-icon'),
  soundOffIcon: document.getElementById('sound-off-icon'),
  
  // Quiz Screen Elements
  currentQuestionNum: document.getElementById('current-question-num'),
  totalQuestionsNum: document.getElementById('total-questions-num'),
  timerProgress: document.getElementById('timer-progress'),
  timerText: document.getElementById('timer-text'),
  runningScore: document.getElementById('running-score'),
  linearProgressFill: document.getElementById('linear-progress-fill'),
  questionBadge: document.getElementById('question-badge'),
  questionText: document.getElementById('question-text'),
  optionsGrid: document.getElementById('options-grid'),
  explanationBox: document.getElementById('explanation-box'),
  explanationStatusIcon: document.getElementById('explanation-status-icon'),
  explanationTitle: document.getElementById('explanation-title'),
  explanationText: document.getElementById('explanation-text'),
  nextBtn: document.getElementById('next-btn'),
  nextBtnText: document.getElementById('next-btn-text'),
  
  // Results Screen Elements
  scoreRingProgress: document.getElementById('score-ring-progress'),
  finalPercentage: document.getElementById('final-percentage'),
  finalScoreFraction: document.getElementById('final-score-fraction'),
  performanceGrade: document.getElementById('performance-grade'),
  performanceFeedback: document.getElementById('performance-feedback'),
  reviewList: document.getElementById('review-list'),
  restartQuizBtn: document.getElementById('restart-quiz-btn')
};

// ==========================================
// 4. Initialization & Event Bindings
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  if (typeof QUIZ_QUESTIONS !== 'undefined') {
    state.originalQuestions = QUIZ_QUESTIONS;
  } else {
    console.error("Quiz questions database (questions.js) could not be loaded.");
  }
  
  setupEventListeners();
});

function setupEventListeners() {
  elements.startQuizBtn.addEventListener('click', () => {
    soundEngine.init(); 
    startQuiz();
  });
  
  elements.nextBtn.addEventListener('click', () => {
    if (state.hasAnswered) {
      moveToNext();
    }
  });
  
  elements.restartQuizBtn.addEventListener('click', () => {
    resetQuiz();
  });
  
  elements.soundToggleBtn.addEventListener('click', () => {
    soundEngine.enabled = !soundEngine.enabled;
    if (soundEngine.enabled) {
      elements.soundOnIcon.classList.remove('hidden');
      elements.soundOffIcon.classList.add('hidden');
      soundEngine.playWarningTick(); 
    } else {
      elements.soundOnIcon.classList.add('hidden');
      elements.soundOffIcon.classList.remove('hidden');
    }
  });
}

function showScreen(screenKey) {
  Object.keys(screens).forEach(key => {
    screens[key].classList.remove('active');
  });
  screens[screenKey].classList.add('active');
}

// ==========================================
// 5. Quiz Life Cycle & Game Play
// ==========================================
function startQuiz() {
  const selectedCat = elements.categorySelect.value;
  const selectedDiff = elements.difficultySelect.value;
  
  // 1. Filter original pool by category and difficulty
  let pool = state.originalQuestions.filter(q => {
    const matchCat = (selectedCat === 'all' || q.category === selectedCat);
    const matchDiff = (selectedDiff === 'all' || q.difficulty === selectedDiff);
    return matchCat && matchDiff;
  });
  
  // Shuffle candidate pool
  pool.sort(() => Math.random() - 0.5);
  
  // 2. Determine session length (15 questions for Combined, 10 questions for single topic)
  const sessionLength = (selectedCat === 'all') ? 15 : 10;
  
  // 3. Slice to selected size
  state.filteredQuestions = pool.slice(0, sessionLength);
  
  // Fallback: If for some reason we have fewer questions matching selection
  if (state.filteredQuestions.length === 0) {
    alert("Not enough questions matched your selection. Shuffling and loading all categories instead.");
    const fallbackPool = [...state.originalQuestions];
    fallbackPool.sort(() => Math.random() - 0.5);
    state.filteredQuestions = fallbackPool.slice(0, 15);
  }
  
  // 4. Dynamically shuffle the option choices for each question to eliminate index bias
  state.filteredQuestions.forEach(q => {
    q.correctAnswerText = q.options[q.answer];
    q.shuffledOptions = [...q.options];
    q.shuffledOptions.sort(() => Math.random() - 0.5);
    q.shuffledAnswerIndex = q.shuffledOptions.indexOf(q.correctAnswerText);
  });
  
  // Reset runtime metrics
  state.currentIndex = 0;
  state.score = 0;
  state.answers = [];
  
  elements.totalQuestionsNum.textContent = String(state.filteredQuestions.length).padStart(2, '0');
  elements.runningScore.textContent = '00';
  
  showScreen('quiz');
  loadQuestion();
}

function loadQuestion() {
  state.hasAnswered = false;
  state.timeLeft = MAX_TIME;
  
  // Reset panel views
  elements.explanationBox.classList.add('hidden');
  elements.explanationBox.classList.remove('correct-feedback', 'incorrect-feedback');
  elements.nextBtn.classList.add('disabled');
  elements.nextBtn.disabled = true;
  elements.timerProgress.classList.remove('warning');
  
  const currentQ = state.filteredQuestions[state.currentIndex];
  
  // Render labels
  elements.currentQuestionNum.textContent = String(state.currentIndex + 1).padStart(2, '0');
  elements.questionBadge.textContent = `${currentQ.category} • ${currentQ.difficulty.toUpperCase()}`;
  elements.questionText.textContent = currentQ.question;
  
  // Update progress bars
  const progressPercent = ((state.currentIndex) / state.filteredQuestions.length) * 100;
  elements.linearProgressFill.style.width = `${progressPercent}%`;
  
  // Populate options using the runtime shuffled array
  elements.optionsGrid.innerHTML = '';
  currentQ.shuffledOptions.forEach((opt, index) => {
    const optLetter = String.fromCharCode(65 + index); // A, B, C, D
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.innerHTML = `
      <span class="option-index">${optLetter}</span>
      <span class="option-content">${escapeHTML(opt)}</span>
      <span class="feedback-icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="check-icon hidden" width="16" height="16"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="cross-icon hidden" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </span>
    `;
    button.addEventListener('click', () => handleOptionSelection(index));
    elements.optionsGrid.appendChild(button);
  });
  
  // Update navigation button label
  if (state.currentIndex === state.filteredQuestions.length - 1) {
    elements.nextBtnText.textContent = "See Final Results";
  } else {
    elements.nextBtnText.textContent = "Next Question";
  }
  
  resetAndStartTimer();
}

function resetAndStartTimer() {
  clearInterval(state.timerInterval);
  updateTimerUI();
  
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    
    if (state.timeLeft <= 3 && state.timeLeft > 0) {
      elements.timerProgress.classList.add('warning');
      soundEngine.playWarningTick();
    }
    
    updateTimerUI();
    
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  elements.timerText.textContent = state.timeLeft;
  const progressRatio = state.timeLeft / MAX_TIME;
  const strokeValue = progressRatio * 100;
  elements.timerProgress.style.strokeDasharray = `${strokeValue}, 100`;
}

function handleOptionSelection(selectedIndex) {
  if (state.hasAnswered) return; 
  clearInterval(state.timerInterval);
  state.hasAnswered = true;
  
  const currentQ = state.filteredQuestions[state.currentIndex];
  // Compare against the dynamically tracked index of the correct text
  const isCorrect = (selectedIndex === currentQ.shuffledAnswerIndex);
  
  state.answers.push({
    questionId: currentQ.id,
    question: currentQ.question,
    category: currentQ.category,
    options: currentQ.shuffledOptions,
    selectedIndex: selectedIndex,
    correctIndex: currentQ.shuffledAnswerIndex,
    isCorrect: isCorrect
  });
  
  if (isCorrect) {
    state.score++;
    elements.runningScore.textContent = String(state.score).padStart(2, '0');
    soundEngine.playSuccess();
    showVisualFeedback(selectedIndex, true);
    revealExplanation(true, currentQ.explanation);
  } else {
    soundEngine.playFailure();
    showVisualFeedback(selectedIndex, false, currentQ.shuffledAnswerIndex);
    revealExplanation(false, currentQ.explanation);
  }
  
  elements.nextBtn.classList.remove('disabled');
  elements.nextBtn.disabled = false;
}

function handleTimeOut() {
  state.hasAnswered = true;
  const currentQ = state.filteredQuestions[state.currentIndex];
  
  state.answers.push({
    questionId: currentQ.id,
    question: currentQ.question,
    category: currentQ.category,
    options: currentQ.shuffledOptions,
    selectedIndex: -1, 
    correctIndex: currentQ.shuffledAnswerIndex,
    isCorrect: false
  });
  
  soundEngine.playFailure();
  showVisualFeedback(-1, false, currentQ.shuffledAnswerIndex);
  revealExplanation(false, `Time ran out! ${currentQ.explanation}`);
  
  elements.nextBtn.classList.remove('disabled');
  elements.nextBtn.disabled = false;
}

function showVisualFeedback(selectedIndex, isCorrect, correctIndex = null) {
  const buttons = elements.optionsGrid.querySelectorAll('.option-btn');
  
  buttons.forEach((btn, index) => {
    btn.classList.add('answered');
    
    if (index === selectedIndex) {
      if (isCorrect) {
        btn.classList.add('correct');
        btn.querySelector('.check-icon').classList.remove('hidden');
      } else {
        btn.classList.add('incorrect');
        btn.querySelector('.cross-icon').classList.remove('hidden');
      }
    } else if (index === correctIndex) {
      btn.classList.add('correct');
      btn.querySelector('.check-icon').classList.remove('hidden');
    } else {
      btn.classList.add('dimmed');
    }
  });
}

function revealExplanation(isCorrect, explanationText) {
  elements.explanationBox.classList.remove('hidden');
  
  if (isCorrect) {
    elements.explanationBox.classList.add('correct-feedback');
    elements.explanationStatusIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/></svg>
    `;
    elements.explanationTitle.textContent = "CORRECT ANSWER";
  } else {
    elements.explanationBox.classList.add('incorrect-feedback');
    elements.explanationStatusIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>
    `;
    elements.explanationTitle.textContent = "INCORRECT ANSWER";
  }
  
  elements.explanationText.textContent = explanationText;
}

function moveToNext() {
  state.currentIndex++;
  
  if (state.currentIndex < state.filteredQuestions.length) {
    loadQuestion();
  } else {
    elements.linearProgressFill.style.width = '100%';
    endQuiz();
  }
}

// ==========================================
// 6. Post-Quiz Evaluation Summary
// ==========================================
function endQuiz() {
  clearInterval(state.timerInterval);
  showScreen('results');
  soundEngine.playCompletion();
  
  const total = state.filteredQuestions.length;
  const score = state.score;
  const percentage = Math.round((score / total) * 100);
  
  setTimeout(() => {
    elements.scoreRingProgress.style.strokeDasharray = `${percentage}, 100`;
  }, 100);
  
  animatePercentageCount(percentage);
  elements.finalScoreFraction.textContent = `${score} of ${total} answers correct`;
  
  let grade = "";
  let feedback = "";
  if (percentage === 100) {
    grade = "Absolute Perfection!";
    feedback = "You cleared every question with master-level accuracy. Exceptional work!";
  } else if (percentage >= 80) {
    grade = "Outstanding Performance";
    feedback = "You have an excellent grasp of these topics. Very close to perfection!";
  } else if (percentage >= 50) {
    grade = "Solid Effort";
    feedback = "Good results, but there is still room for optimization. Check details below.";
  } else {
    grade = "Further Study Recommended";
    feedback = "A few gaps in knowledge were highlighted. Review the card explanations below and try again!";
  }
  
  elements.performanceGrade.textContent = grade;
  elements.performanceFeedback.textContent = feedback;
  
  buildReviewInterface();
}

function animatePercentageCount(targetVal) {
  let currentVal = 0;
  elements.finalPercentage.textContent = '0%';
  
  if (targetVal === 0) return;
  
  const duration = 1200; 
  const intervalTime = 16; 
  const increment = targetVal / (duration / intervalTime);
  
  const counter = setInterval(() => {
    currentVal += increment;
    if (currentVal >= targetVal) {
      elements.finalPercentage.textContent = `${targetVal}%`;
      clearInterval(counter);
    } else {
      elements.finalPercentage.textContent = `${Math.floor(currentVal)}%`;
    }
  }, intervalTime);
}

function buildReviewInterface() {
  elements.reviewList.innerHTML = '';
  
  state.answers.forEach((ans, index) => {
    const item = document.createElement('div');
    item.className = 'review-item';
    
    const statusText = ans.isCorrect ? 'Correct' : (ans.selectedIndex === -1 ? 'Timeout' : 'Incorrect');
    const statusClass = ans.isCorrect ? 'correct' : 'incorrect';
    
    const selectedText = ans.selectedIndex !== -1 ? ans.options[ans.selectedIndex] : 'No answer provided';
    const correctText = ans.options[ans.correctIndex];
    
    const answerCompareHTML = ans.isCorrect
      ? `<div class="review-answer-line">
           <span class="answer-label">Answer:</span>
           <span class="answer-val highlight-correct">${escapeHTML(correctText)}</span>
         </div>`
      : `<div class="review-answer-line">
           <span class="answer-label">Your Answer:</span>
           <span class="answer-val highlight-selected-incorrect">${escapeHTML(selectedText)}</span>
         </div>
         <div class="review-answer-line">
           <span class="answer-label">Correct Answer:</span>
           <span class="answer-val highlight-correct">${escapeHTML(correctText)}</span>
         </div>`;

    item.innerHTML = `
      <div class="review-meta">
        <span class="review-category">Q${index + 1} &bull; ${ans.category}</span>
        <span class="review-status ${statusClass}">
          ${ans.isCorrect ? '✓' : '✗'} ${statusText}
        </span>
      </div>
      <p class="review-question">${escapeHTML(ans.question)}</p>
      <div class="review-answers">
        ${answerCompareHTML}
      </div>
    `;
    elements.reviewList.appendChild(item);
  });
}

function resetQuiz() {
  showScreen('start');
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
