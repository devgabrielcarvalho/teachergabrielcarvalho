// ===== ENGLISH LEVEL TEST DATA =====
const englishTestData = {
  beginner: {
    level: "Iniciante",
    color: "#10b981",
    questions: [
      { type: "multiple", question: "What is your name?", options: ["Qual é seu nome?", "Onde você mora?", "Como você está?"], correct: 0 },
      { type: "fill", question: "I ___ from Brazil.", options: ["am", "is", "are"], correct: 0 },
      { type: "translate", question: "Traduzir: Olá", options: ["Hello", "Goodbye", "Thanks"], correct: 0 },
      { type: "multiple", question: "How are you?", options: ["Como você está?", "Qual é seu nome?", "De onde você é?"], correct: 0 },
      { type: "fill", question: "She ___ a teacher.", options: ["am", "is", "are"], correct: 1 }
    ]
  },
  intermediate: {
    level: "Intermediário",
    color: "#f59e0b",
    questions: [
      { type: "multiple", question: "I have been living here for 5 years.", options: ["Present Perfect Continuous", "Simple Past", "Present Perfect"], correct: 0 },
      { type: "fill", question: "If I ___ you were coming, I would have prepared dinner.", options: ["knew", "had known", "would know"], correct: 1 },
      { type: "translate", question: "Traduzir: Eu gostaria de aprender inglês fluentemente.", options: ["I would like to learn English fluently", "I like to learn English", "I want learn English"], correct: 0 },
      { type: "multiple", question: "What does 'procrastinate' mean?", options: ["Adiar ou deixar para depois", "Planejar com antecedência", "Trabalhar rápido"], correct: 0 },
      { type: "fill", question: "She suggested that he ___ more attention in class.", options: ["pay", "pays", "paid"], correct: 0 }
    ]
  },
  advanced: {
    level: "Avançado",
    color: "#ef4444",
    questions: [
      { type: "multiple", question: "The phenomenon is ubiquitous in modern society.", options: ["Onipresente", "Raro", "Controverso"], correct: 0 },
      { type: "fill", question: "His ___ demeanor belied the turmoil within.", options: ["placid", "turbulent", "erratic"], correct: 0 },
      { type: "translate", question: "Traduzir: A integridade é fundamental para o sucesso profissional.", options: ["Integrity is fundamental to professional success", "Integrity is fun to professional success", "Integrity is basic for professional"], correct: 0 },
      { type: "multiple", question: "What is a 'paradigm shift'?", options: ["Uma mudança fundamental na forma de pensar", "Um pequeno ajuste", "Um erro comum"], correct: 0 },
      { type: "fill", question: "The author's ___ use of metaphor elevates the narrative.", options: ["judicious", "frivolous", "excessive"], correct: 0 }
    ]
  }
};

let currentTestLevel = null;
let currentTestQuestion = 0;
let testCorrectAnswers = 0;

function renderLevelSelection() {
  const testContainer = document.getElementById('gameContainer');
  
  const levelHTML = `
    <div class="test-level-selection">
      <div class="test-header">
        <h1>📚 Teste seu Inglês</h1>
        <p>Descubra seu nível de proficiência em inglês</p>
      </div>

      <div class="level-cards-container">
        <div class="level-card beginner-card" onclick="startTest('beginner')">
          <div class="level-icon">🌱</div>
          <h3>Iniciante</h3>
          <p>Vocabulário básico e estruturas simples</p>
          <div class="level-badge">5 questões</div>
        </div>

        <div class="level-card intermediate-card" onclick="startTest('intermediate')">
          <div class="level-icon">🚀</div>
          <h3>Intermediário</h3>
          <p>Tempos verbais e expressões mais complexas</p>
          <div class="level-badge">5 questões</div>
        </div>

        <div class="level-card advanced-card" onclick="startTest('advanced')">
          <div class="level-icon">🏆</div>
          <h3>Avançado</h3>
          <p>Vocabulário sofisticado e nuances</p>
          <div class="level-badge">5 questões</div>
        </div>
      </div>

      <p class="test-info">Escolha um nível para começar. Você pode tentar todos!</p>
    </div>
  `;

  testContainer.innerHTML = levelHTML;
}

function startTest(level) {
  currentTestLevel = level;
  currentTestQuestion = 0;
  testCorrectAnswers = 0;
  renderTestQuestion();
}

function renderTestQuestion() {
  if (currentTestQuestion >= englishTestData[currentTestLevel].questions.length) {
    renderTestResults();
    return;
  }

  const testData = englishTestData[currentTestLevel];
  const question = testData.questions[currentTestQuestion];
  const testContainer = document.getElementById('gameContainer');

  let questionHTML = `
    <div class="test-progress">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${((currentTestQuestion + 1) / testData.questions.length) * 100}%"></div>
      </div>
      <span class="progress-text">${currentTestQuestion + 1}/${testData.questions.length}</span>
    </div>

    <div class="test-question-container">
      <div class="test-level-badge" style="background: ${testData.color};">${testData.level}</div>
      <h2 class="test-question">${question.question}</h2>
  `;

  if (question.type === "multiple" || question.type === "fill" || question.type === "translate") {
    questionHTML += `<div class="test-options">`;
    question.options.forEach((option, index) => {
      questionHTML += `
        <button class="test-option-btn" onclick="answerQuestion(${index}, ${question.correct})">
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span class="option-text">${option}</span>
        </button>
      `;
    });
    questionHTML += `</div>`;
  }

  questionHTML += `
      <div class="test-feedback" id="testFeedback"></div>
      <button class="test-next-btn" id="nextBtn" style="display: none;" onclick="nextTestQuestion()">Próxima Questão →</button>
    </div>
  `;

  testContainer.innerHTML = questionHTML;
}

function answerQuestion(selected, correct) {
  const feedback = document.getElementById('testFeedback');
  const nextBtn = document.getElementById('nextBtn');
  const options = document.querySelectorAll('.test-option-btn');

  options.forEach(btn => btn.disabled = true);

  if (selected === correct) {
    testCorrectAnswers++;
    feedback.className = 'test-feedback correct';
    feedback.innerHTML = '✅ Correto! Excelente!';
    options[selected].classList.add('correct-answer');
  } else {
    feedback.className = 'test-feedback incorrect';
    feedback.innerHTML = `❌ Incorreto. A resposta correta é <strong>${String.fromCharCode(65 + correct)}</strong>`;
    options[selected].classList.add('wrong-answer');
    options[correct].classList.add('correct-answer');
  }

  nextBtn.style.display = 'block';
}

function nextTestQuestion() {
  currentTestQuestion++;
  renderTestQuestion();
}

function renderTestResults() {
  const testData = englishTestData[currentTestLevel];
  const totalQuestions = testData.questions.length;
  const percentage = Math.round((testCorrectAnswers / totalQuestions) * 100);
  const testContainer = document.getElementById('gameContainer');

  let resultMessage = '';
  let resultEmoji = '';

  if (percentage === 100) {
    resultMessage = 'Perfeito! Você domina este nível!';
    resultEmoji = '🌟';
  } else if (percentage >= 80) {
    resultMessage = 'Excelente desempenho! Você está pronto para o próximo nível!';
    resultEmoji = '🎉';
  } else if (percentage >= 60) {
    resultMessage = 'Bom trabalho! Pratique um pouco mais neste nível.';
    resultEmoji = '👍';
  } else {
    resultMessage = 'Não desista! Continue praticando!';
    resultEmoji = '💪';
  }

  const resultHTML = `
    <div class="test-results">
      <div class="result-header">
        <h2>${resultEmoji} Seus Resultados</h2>
        <p class="result-message">${resultMessage}</p>
      </div>

      <div class="result-score">
        <div class="score-circle" style="border-color: ${testData.color};">
          <div class="score-percentage">${percentage}%</div>
          <div class="score-subtitle">${testCorrectAnswers}/${totalQuestions} acertos</div>
        </div>
      </div>

      <div class="result-level-info">
        <h3>Nível: ${testData.level}</h3>
        <p>Você completou o teste de ${testData.level.toLowerCase()}!</p>
      </div>

      <div class="result-actions">
        <button class="btn-try-another" onclick="renderLevelSelection()">🔄 Tentar Outro Nível</button>
        <a href="https://wa.me/5535992087590?text=Olá%20Teacher%20Gabriel!%20Fiz%20o%20teste%20de%20inglês%20e%20tirei%20${percentage}%25%20no%20nível%20${testData.level}!%20Quero%20agendar%20um%20café%20virtual%20gratuito%20para%20aprender%20a%20falar%20inglês%20com%20confiança!" target="_blank" class="btn-whatsapp-result">
          📱 Agendar Aula Experimental Gratuita
        </a>
      </div>
    </div>
  `;

  testContainer.innerHTML = resultHTML;
}

// Inicializar teste ao abrir modal
function initializeTest() {
  const gameContainer = document.getElementById('gameContainer');
  gameContainer.innerHTML = '';
  renderLevelSelection();
}
