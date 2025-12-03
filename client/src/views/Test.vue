<template>
  <div class="study-page">
    
    <div class="study-modes">
      <div class="mode-item" :class="{active: mode === 'flashcard'}" @click="mode = 'flashcard'">
        <i class="clone outline icon"></i> Flashcards
      </div>
      <div class="mode-item" :class="{active: mode === 'quiz'}" @click="resetQuiz()">
        <i class="edit outline icon"></i> Learn (Quiz)
      </div>
    </div>

    <div v-if="mode === 'flashcard'" class="mode-container">
      <div class="flashcard-scene" @click="flipCard" v-if="currentWord">
        <div class="flashcard" :class="{ 'is-flipped': isFlipped }">
          <div class="card-face card-front">
            {{ currentWord.english }}
            <div class="hint">Click to flip</div>
          </div>
          <div class="card-face card-back">
            {{ currentWord.vietnam }}
          </div>
        </div>
      </div>
      
      <div class="controls" v-if="words.length > 0">
        <button class="ctrl-btn" @click="prevCard"><i class="arrow left icon"></i></button>
        <div class="progress">{{ currentIndex + 1 }} / {{ words.length }}</div>
        <button class="ctrl-btn" @click="nextCard"><i class="arrow right icon"></i></button>
      </div>
    </div>

    <div v-if="mode === 'quiz'" class="mode-container quiz-mode">
      <div v-if="!quizStarted" class="quiz-setup">
        <h3>Ready to learn?</h3>
        <div class="setup-actions">
          <button class="ui button primary large" @click="startQuiz(5)">5 Questions</button>
          <button class="ui button primary large" @click="startQuiz(10)" :disabled="words.length < 10">10 Questions</button>
        </div>
      </div>

      <div v-else-if="quizEnded" class="quiz-result">
        <div class="score-circle">
          <span>{{ score }}</span><small>/{{ totalQuestions }}</small>
        </div>
        <h3>Great job!</h3>
        <button class="ui button basic" @click="resetQuiz()">Study Again</button>
      </div>

      <div v-else class="quiz-running">
        <div class="quiz-progress-bar">
          <div class="bar-fill" :style="{width: (questionNumber / totalQuestions * 100) + '%'}"></div>
        </div>
        
        <div class="question-card">
          <div class="q-label">Translate this term</div>
          <h2 class="q-text">{{ showVietnam ? currentQuizWord.vietnam : currentQuizWord.english }}</h2>
          
          <form @submit.prevent="checkAnswer" class="answer-box">
            <input 
              type="text" 
              v-model="userAnswer" 
              placeholder="Type your answer..." 
              :disabled="answered"
              ref="quizInput"
            />
            <button class="ui button primary" :disabled="answered">Check</button>
          </form>

          <div v-if="feedback" class="feedback-msg" :class="isCorrect ? 'correct' : 'wrong'">
            {{ feedback }}
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { viewAllWords } from '@/helpers/api';

export default {
  name: 'StudyModes',
  data() {
    return {
      words: [], mode: 'flashcard',
      currentIndex: 0, isFlipped: false,
      quizWords: [], currentQuizWord: null, showVietnam: true, userAnswer: '', score: 0, feedback: '', isCorrect: false, questionNumber: 1, totalQuestions: 0, quizStarted: false, quizEnded: false, answered: false
    };
  },
  computed: { currentWord() { return this.words[this.currentIndex]; } },
  async mounted() { this.words = await viewAllWords() || []; },
  methods: {
    flipCard() { this.isFlipped = !this.isFlipped; },
    nextCard() { if (this.currentIndex < this.words.length - 1) { this.isFlipped = false; setTimeout(() => this.currentIndex++, 200); } },
    prevCard() { if (this.currentIndex > 0) { this.isFlipped = false; setTimeout(() => this.currentIndex--, 200); } },
    startQuiz(num) {
      this.quizWords = this.words.slice().sort(() => 0.5 - Math.random()).slice(0, num);
      this.totalQuestions = this.quizWords.length;
      this.questionNumber = 1; this.score = 0; this.quizStarted = true; this.quizEnded = false; this.nextQuizQuestion();
    },
    resetQuiz() { this.mode = 'quiz'; this.quizStarted = false; this.quizEnded = false; },
    nextQuizQuestion() {
      if (this.questionNumber > this.totalQuestions) { this.quizEnded = true; return; }
      this.currentQuizWord = this.quizWords[this.questionNumber - 1];
      this.userAnswer = ''; this.feedback = ''; this.answered = false; this.showVietnam = Math.random() < 0.5;
      this.$nextTick(() => { if(this.$refs.quizInput) this.$refs.quizInput.focus(); });
    },
    checkAnswer() {
      if (this.answered) return;
      const correct = (this.showVietnam ? this.currentQuizWord.english : this.currentQuizWord.vietnam).trim().toLowerCase();
      const user = this.userAnswer.trim().toLowerCase();
      this.answered = true;
      if (user === correct) { this.score++; this.isCorrect = true; this.feedback = "Correct!"; } 
      else { this.isCorrect = false; this.feedback = `Incorrect. Correct answer: ${correct}`; }
      setTimeout(() => { this.questionNumber++; this.nextQuizQuestion(); }, 1500);
    }
  }
};
</script>

<style scoped>
.study-page { max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
.study-modes { display: flex; gap: 20px; margin-bottom: 30px; border-bottom: 2px solid #edeff4; width: 100%; justify-content: center; }
.mode-item { padding: 10px 20px; font-weight: 600; color: #586380; cursor: pointer; border-bottom: 3px solid transparent; transition: 0.2s; }
.mode-item.active { color: #4255ff; border-bottom-color: #4255ff; }
.mode-container { width: 100%; max-width: 600px; min-height: 300px; }

/* Flashcard Styles */
.flashcard-scene { height: 320px; perspective: 1000px; cursor: pointer; margin-bottom: 20px; }
.flashcard { width: 100%; height: 100%; position: relative; transition: transform 0.6s; transform-style: preserve-3d; }
.flashcard.is-flipped { transform: rotateX(180deg); }
.card-face { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; font-size: 2rem; color: #2e3856; text-align: center; padding: 20px; }
.card-front .hint { position: absolute; bottom: 15px; font-size: 0.8rem; color: #939bb4; text-transform: uppercase; letter-spacing: 1px; }
.card-back { transform: rotateX(180deg); background: #f6f7fb; border: 2px solid #edeff4; color: #4255ff; font-weight: 700; }
.controls { display: flex; justify-content: center; gap: 20px; align-items: center; }
.ctrl-btn { width: 44px; height: 44px; border-radius: 50%; border: 2px solid #edeff4; background: white; cursor: pointer; color: #586380; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
.ctrl-btn:hover { border-color: #4255ff; color: #4255ff; }

/* Quiz Styles */
.quiz-mode { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); text-align: center; }
.score-circle { width: 100px; height: 100px; border: 4px solid #4255ff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 800; color: #4255ff; margin: 0 auto 20px; flex-direction: column; line-height: 1; }
.quiz-progress-bar { height: 6px; background: #edeff4; border-radius: 3px; margin-bottom: 30px; overflow: hidden; }
.bar-fill { height: 100%; background: #4255ff; transition: width 0.3s; }
.q-text { font-size: 1.8rem; margin-bottom: 30px; color: #2e3856; }
.answer-box { display: flex; gap: 10px; }
.answer-box input { flex: 1; padding: 12px; border: 2px solid #edeff4; border-radius: 8px; font-size: 1.1rem; outline: none; }
.feedback-msg { margin-top: 20px; font-weight: 600; padding: 10px; border-radius: 6px; }
.feedback-msg.correct { color: #166534; background: #dcfce7; }
.feedback-msg.wrong { color: #991b1b; background: #fee2e2; }
</style>