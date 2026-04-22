<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Word Scramble Game - OAK Idiomas</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-size: 16px; }
    body {
      font-family: 'Inter', sans-serif;
      background: linear-gradient(135deg, #0f2557 0%, #1a3a7a 100%);
      color: #1e293b;
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .game-container {
      background: #ffffff;
      border-radius: 24px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      padding: 48px;
      max-width: 600px;
      width: 100%;
    }
    .game-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .game-header h1 {
      font-size: 2rem;
      font-weight: 800;
      color: #0f2557;
      margin-bottom: 8px;
    }
    .game-header p {
      font-size: 1rem;
      color: #64748b;
    }
    .game-score {
      display: flex;
      justify-content: space-around;
      margin-bottom: 32px;
      padding: 20px;
      background: #f8fafc;
      border-radius: 16px;
    }
    .score-item {
      text-align: center;
    }
    .score-label {
      font-size: 0.85rem;
      color: #64748b;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .score-value {
      font-size: 1.8rem;
      font-weight: 800;
      color: #f97316;
    }
    .game-content {
      margin-bottom: 32px;
    }
    .question {
      font-size: 1rem;
      color: #64748b;
      margin-bottom: 16px;
      text-align: center;
    }
    .question strong {
      color: #0f2557;
    }
    .scrambled-word {
      background: #f1f5f9;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px;
      text-align: center;
      margin-bottom: 24px;
      font-size: 1.4rem;
      font-weight: 700;
      color: #0f2557;
      letter-spacing: 2px;
      word-break: break-all;
    }
    .input-group {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }
    #answerInput {
      flex: 1;
      padding: 14px 16px;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      font-size: 1rem;
      font-family: 'Inter', sans-serif;
      transition: border-color 0.2s;
    }
    #answerInput:focus {
      outline: none;
      border-color: #f97316;
    }
    #answerInput.correct {
      border-color: #25D366;
      background: #f0fdf4;
    }
    #answerInput.incorrect {
      border-color: #ef4444;
      background: #fef2f2;
    }
    .button-group {
      display: flex;
      gap: 12px;
    }
    button {
      flex: 1;
      padding: 14px 24px;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      font-family: 'Inter', sans-serif;
    }
    .btn-submit {
      background: #f97316;
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
    }
    .btn-submit:hover {
      background: #ea6c0a;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(249, 115, 22, 0.4);
    }
    .btn-submit:disabled {
      background: #cbd5e1;
      cursor: not-allowed;
      transform: none;
    }
    .btn-skip {
      background: #e2e8f0;
      color: #0f2557;
    }
    .btn-skip:hover {
      background: #cbd5e1;
    }
    .feedback {
      margin-top: 16px;
      padding: 16px;
      border-radius: 12px;
      text-align: center;
      font-weight: 600;
      display: none;
    }
    .feedback.show {
      display: block;
    }
    .feedback.correct {
      background: #f0fdf4;
      color: #25D366;
      border: 2px solid #25D366;
    }
    .feedback.incorrect {
      background: #fef2f2;
      color: #ef4444;
      border: 2px solid #ef4444;
    }
    .game-over {
      text-align: center;
      display: none;
    }
    .game-over.show {
      display: block;
    }
    .game-over h2 {
      font-size: 1.8rem;
      color: #0f2557;
      margin-bottom: 16px;
    }
    .game-over p {
      font-size: 1rem;
      color: #64748b;
      margin-bottom: 24px;
    }
    .final-score {
      font-size: 2.4rem;
      font-weight: 800;
      color: #f97316;
      margin-bottom: 24px;
    }
    .btn-restart {
      background: #25D366;
      color: #ffffff;
      padding: 16px 32px;
      font-size: 1.05rem;
      margin-bottom: 16px;
      width: 100%;
    }
    .btn-restart:hover {
      background: #1ebe5d;
      transform: translateY(-2px);
    }
    .btn-whatsapp {
      background: #25D366;
      color: #ffffff;
      padding: 16px 32px;
      font-size: 1.05rem;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-decoration: none;
    }
    .btn-whatsapp:hover {
      background: #1ebe5d;
      transform: translateY(-2px);
    }
    .hint {
      font-size: 0.85rem;
      color: #64748b;
      margin-top: 12px;
      text-align: center;
      font-style: italic;
    }
    @media (max-width: 600px) {
      .game-container {
        padding: 32px 24px;
      }
      .game-header h1 {
        font-size: 1.6rem;
      }
      .scrambled-word {
        font-size: 1.2rem;
      }
      .button-group {
        flex-direction: column;
      }
    }
  </style>
</head>
<body>

  <div class="game-container">
    <div class="game-header">
      <h1>🎮 Word Scramble Challenge</h1>
      <p>Organize as palavras para formar frases em inglês</p>
    </div>

    <div class="game-score">
      <div class="score-item">
        <div class="score-label">Acertos</div>
        <div class="score-value" id="correctScore">0</div>
      </div>
      <div class="score-item">
        <div class="score-label">Questão</div>
        <div class="score-value" id="questionNumber">1/10</div>
      </div>
      <div class="score-item">
        <div class="score-label">Taxa</div>
        <div class="score-value" id="percentage">0%</div>
      </div>
    </div>

    <div class="game-content" id="gameContent">
      <div class="question">
        <strong>Organize as palavras:</strong>
      </div>
      <div class="scrambled-word" id="scrambledWord">HELLO WORLD</div>
      <div class="hint" id="hint">Dica: Uma saudação comum</div>
      
      <div class="input-group">
        <input type="text" id="answerInput" placeholder="Digite sua resposta aqui..." autocomplete="off" />
      </div>

      <div class="button-group">
        <button class="btn-submit" id="submitBtn">Enviar</button>
        <button class="btn-skip" id="skipBtn">Pular</button>
      </div>

      <div class="feedback" id="feedback"></div>
    </div>

    <div class="game-over" id="gameOver">
      <h2>🎉 Parabéns!</h2>
      <p>Você completou o desafio de inglês!</p>
      <div class="final-score" id="finalScore">0/10</div>
      <p>Você acertou <strong id="finalPercentage">0%</strong> das questões.</p>
      <p style="margin-top: 24px; color: #0f2557; font-weight: 600;">Quer aprender muito mais e falar inglês com fluência?</p>
      <button class="btn-restart" id="restartBtn">🔄 Jogar Novamente</button>
      <a href="https://wa.me/5535992087590?text=Olá%20Teacher%20Gabriel!%20Adorei%20o%20jogo%20de%20inglês!%20Quero%20agendar%20um%20café%20virtual%20gratuito!" class="btn-whatsapp" target="_blank">
        📱 Agendar Café Virtual Gratuito
      </a>
    </div>
  </div>

  <script>
    const questions = [
      { scrambled: "HELLO WORLD", answer: "hello world", hint: "Uma saudação comum", translation: "Olá Mundo" },
      { scrambled: "MY NAME IS", answer: "my name is", hint: "Como você se apresenta", translation: "Meu nome é" },
      { scrambled: "HOW ARE YOU", answer: "how are you", hint: "Uma pergunta comum", translation: "Como você está?" },
      { scrambled: "NICE TO MEET YOU", answer: "nice to meet you", hint: "Quando você conhece alguém", translation: "Prazer em conhecê-lo" },
      { scrambled: "WHAT IS YOUR NAME", answer: "what is your name", hint: "Perguntando o nome", translation: "Qual é seu nome?" },
      { scrambled: "I LOVE ENGLISH", answer: "i love english", hint: "Expressando afeto", translation: "Eu amo inglês" },
      { scrambled: "WHERE ARE YOU FROM", answer: "where are you from", hint: "Perguntando a origem", translation: "De onde você é?" },
      { scrambled: "THANK YOU VERY MUCH", answer: "thank you very much", hint: "Agradecimento formal", translation: "Muito obrigado" },
      { scrambled: "GOOD MORNING", answer: "good morning", hint: "Saudação matinal", translation: "Bom dia" },
      { scrambled: "SEE YOU LATER", answer: "see you later", hint: "Despedida informal", translation: "Até mais tarde" }
    ];

    let currentQuestion = 0;
    let correctAnswers = 0;
    let gameActive = true;

    const gameContent = document.getElementById('gameContent');
    const gameOver = document.getElementById('gameOver');
    const scrambledWord = document.getElementById('scrambledWord');
    const hint = document.getElementById('hint');
    const answerInput = document.getElementById('answerInput');
    const submitBtn = document.getElementById('submitBtn');
    const skipBtn = document.getElementById('skipBtn');
    const feedback = document.getElementById('feedback');
    const correctScore = document.getElementById('correctScore');
    const questionNumber = document.getElementById('questionNumber');
    const percentage = document.getElementById('percentage');
    const finalScore = document.getElementById('finalScore');
    const finalPercentage = document.getElementById('finalPercentage');
    const restartBtn = document.getElementById('restartBtn');

    function shuffleWord(word) {
      const arr = word.split('');
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr.join(' ');
    }

    function loadQuestion() {
      if (currentQuestion >= questions.length) {
        endGame();
        return;
      }

      const q = questions[currentQuestion];
      scrambledWord.textContent = shuffleWord(q.scrambled);
      hint.textContent = `Dica: ${q.hint}`;
      answerInput.value = '';
      answerInput.className = '';
      feedback.className = 'feedback';
      feedback.textContent = '';
      answerInput.focus();
      questionNumber.textContent = `${currentQuestion + 1}/${questions.length}`;
    }

    function checkAnswer() {
      const userAnswer = answerInput.value.toLowerCase().trim();
      const correctAnswer = questions[currentQuestion].answer.toLowerCase();

      if (userAnswer === correctAnswer) {
        correctAnswers++;
        answerInput.className = 'correct';
        feedback.className = 'feedback show correct';
        feedback.textContent = '✅ Correto! Parabéns!';
        submitBtn.disabled = true;
        skipBtn.disabled = true;
        
        setTimeout(() => {
          currentQuestion++;
          updateScore();
          loadQuestion();
          submitBtn.disabled = false;
          skipBtn.disabled = false;
        }, 1500);
      } else {
        answerInput.className = 'incorrect';
        feedback.className = 'feedback show incorrect';
        feedback.textContent = `❌ Incorreto. A resposta correta é: "${questions[currentQuestion].answer}"`;
        submitBtn.disabled = true;
        skipBtn.disabled = true;
        
        setTimeout(() => {
          currentQuestion++;
          updateScore();
          loadQuestion();
          submitBtn.disabled = false;
          skipBtn.disabled = false;
        }, 2000);
      }
    }

    function skipQuestion() {
      currentQuestion++;
      updateScore();
      loadQuestion();
    }

    function updateScore() {
      correctScore.textContent = correctAnswers;
      const perc = Math.round((correctAnswers / questions.length) * 100);
      percentage.textContent = `${perc}%`;
    }

    function endGame() {
      gameContent.style.display = 'none';
      gameOver.classList.add('show');
      finalScore.textContent = `${correctAnswers}/${questions.length}`;
      const perc = Math.round((correctAnswers / questions.length) * 100);
      finalPercentage.textContent = `${perc}%`;
    }

    function restartGame() {
      currentQuestion = 0;
      correctAnswers = 0;
      gameContent.style.display = 'block';
      gameOver.classList.remove('show');
      updateScore();
      loadQuestion();
    }

    submitBtn.addEventListener('click', checkAnswer);
    skipBtn.addEventListener('click', skipQuestion);
    restartBtn.addEventListener('click', restartGame);
    answerInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !submitBtn.disabled) {
        checkAnswer();
      }
    });

    loadQuestion();
  </script>

</body>
</html>
