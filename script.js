(function () {
  "use strict";

  const MAX_STEPS = 6;
  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const TOPIC_LABELS = {
    boy: "Boy Gelişimi",
    kilo: "Ağırlık Gelişimi",
    kemik: "Kemik Gelişimi",
    dis: "Diş Gelişimi",
    oran: "Vücut Oranları",
    agirlikMerkezi: "Ağırlık Merkezi",
    persentil: "Persentil Değerleri"
  };

  // DOM Elemanları
  const progressText = document.getElementById("progress-text");
  const restartBtn = document.getElementById("restart-btn");
  const playAgainBtn = document.getElementById("play-again-btn");

  const caterpillarStage = document.getElementById("caterpillar-stage");
  const butterflyStage = document.getElementById("butterfly-stage");
  const caterpillarSvg = document.getElementById("caterpillar-svg");
  const caterpillarTitle = document.getElementById("caterpillar-svg-title");
  const stageCaption = document.getElementById("stage-caption");
  const segments = Array.from(document.querySelectorAll("#caterpillar-body .segment"));

  const questionCard = document.getElementById("question-card");
  const completionCard = document.getElementById("completion-card");
  const topicPill = document.getElementById("topic-pill");
  const attemptPill = document.getElementById("attempt-pill");
  const questionText = document.getElementById("question-text");
  const optionsList = document.getElementById("options-list");

  const feedbackBox = document.getElementById("feedback-box");
  const feedbackIcon = document.getElementById("feedback-icon");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const nextBtn = document.getElementById("next-btn");

  const statAttempts = document.getElementById("stat-attempts");
  const statCorrect = document.getElementById("stat-correct");
  const statWrong = document.getElementById("stat-wrong");
  const statRate = document.getElementById("stat-rate");

  // Oyun Durumu
  let state = {
    filledCount: 0,
    totalAttempts: 0,
    correctCount: 0,
    wrongCount: 0,
    questionQueue: [],
    currentQuestion: null,
    lastQuestionId: null,
    isAnswered: false
  };

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function refillQueue() {
    const shuffled = shuffleArray(QUESTIONS);
    if (shuffled.length > 1 && state.lastQuestionId !== null && shuffled[0].id === state.lastQuestionId) {
      const swapIndex = Math.floor(Math.random() * (shuffled.length - 1)) + 1;
      const temp = shuffled[0];
      shuffled[0] = shuffled[swapIndex];
      shuffled[swapIndex] = temp;
    }
    state.questionQueue = shuffled;
  }

  function drawNextQuestion() {
    if (state.questionQueue.length === 0) {
      refillQueue();
    }
    const nextQuestion = state.questionQueue.shift();
    state.lastQuestionId = nextQuestion.id;
    return nextQuestion;
  }

  function triggerCaterpillarAnim(className) {
    caterpillarSvg.classList.remove("is-stepping", "is-stepping-back");
    // Tarayıcının animasyonu yeniden başlatabilmesi için reflow
    void caterpillarSvg.getBoundingClientRect();
    caterpillarSvg.classList.add(className);
  }

  function updateCaterpillarVisual(justFilledStep) {
    progressText.textContent = `${state.filledCount} / ${MAX_STEPS}`;
    caterpillarTitle.textContent = `6 parçalı tırtıl gelişim yolu. Şu anda ${state.filledCount} parça dolu.`;

    segments.forEach((seg, index) => {
      const stepNum = index + 1;
      const isFilled = stepNum <= state.filledCount;
      const isCurrent = stepNum === state.filledCount + 1 && state.filledCount < MAX_STEPS;

      seg.classList.toggle("is-filled", isFilled);
      seg.classList.toggle("is-current", isCurrent);
      seg.classList.toggle("is-just-filled", stepNum === justFilledStep);
    });

    caterpillarSvg.classList.toggle("is-happy", state.filledCount > 0);

    if (state.filledCount === 0) {
      stageCaption.textContent = "Her doğru cevap tırtılın bir parçasını renklendirir ve büyütür.";
    } else if (state.filledCount < MAX_STEPS) {
      const remaining = MAX_STEPS - state.filledCount;
      stageCaption.textContent = `Harika gidiyorsunuz! Kelebeğe dönüşmek için ${remaining} adım kaldı.`;
    } else {
      stageCaption.textContent = "Tüm parçalar doldu! Tırtıl artık kelebeğe dönüşmeye hazır.";
    }
  }

  function renderQuestion() {
    state.isAnswered = false;
    state.currentQuestion = drawNextQuestion();
    const q = state.currentQuestion;

    topicPill.textContent = TOPIC_LABELS[q.konu] || "Bedensel Gelişim";
    attemptPill.textContent = `Soru #${state.totalAttempts + 1}`;
    questionText.textContent = q.soru;

    feedbackBox.hidden = true;
    feedbackBox.classList.remove("is-correct", "is-wrong");

    optionsList.innerHTML = "";
    q.secenekler.forEach((optionText, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(index);

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.setAttribute("aria-hidden", "true");
      letterSpan.textContent = OPTION_LETTERS[index] || String(index + 1);

      const labelSpan = document.createElement("span");
      labelSpan.className = "option-label";
      labelSpan.textContent = optionText;

      const stateIcon = document.createElement("span");
      stateIcon.className = "option-state-icon";
      stateIcon.setAttribute("aria-hidden", "true");

      btn.appendChild(letterSpan);
      btn.appendChild(labelSpan);
      btn.appendChild(stateIcon);

      btn.addEventListener("click", () => handleAnswer(index));
      optionsList.appendChild(btn);
    });
  }

  function handleAnswer(selectedIndex) {
    if (state.isAnswered || !state.currentQuestion) {
      return;
    }

    state.isAnswered = true;
    state.totalAttempts += 1;

    const q = state.currentQuestion;
    const isCorrect = selectedIndex === q.dogruIndex;
    const optionButtons = Array.from(optionsList.querySelectorAll(".option-btn"));

    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      const iconEl = btn.querySelector(".option-state-icon");
      if (idx === q.dogruIndex) {
        btn.classList.add("is-correct");
        iconEl.textContent = "✓";
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("is-wrong");
        iconEl.textContent = "✕";
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    if (isCorrect) {
      state.correctCount += 1;
      state.filledCount = Math.min(MAX_STEPS, state.filledCount + 1);
      updateCaterpillarVisual(state.filledCount);
      triggerCaterpillarAnim("is-stepping");

      feedbackBox.classList.remove("is-wrong");
      feedbackBox.classList.add("is-correct");
      feedbackIcon.textContent = "✓";
      feedbackTitle.textContent =
        state.filledCount === MAX_STEPS
          ? "Harika! Son parçayı da tamamladınız!"
          : `Doğru yanıt! Tırtıl ${state.filledCount}. adıma ilerledi.`;
      nextBtn.textContent =
        state.filledCount === MAX_STEPS ? "Kelebeğe Dönüş!" : "Sonraki Soru";
    } else {
      state.wrongCount += 1;
      const wasAtZero = state.filledCount === 0;
      if (state.filledCount > 0) {
        state.filledCount -= 1;
        triggerCaterpillarAnim("is-stepping-back");
      }
      updateCaterpillarVisual(null);

      feedbackBox.classList.remove("is-correct");
      feedbackBox.classList.add("is-wrong");
      feedbackIcon.textContent = "!";
      feedbackTitle.textContent = wasAtZero
        ? "Başlangıç noktasındayız; geriye gitmedik. Doğru yanıta birlikte bakalım."
        : `Bu kez olmadı; son daire boşaldı ve ${state.filledCount}. adıma döndük.`;
      nextBtn.textContent = "Sonraki Soru";
    }

    feedbackExplanation.textContent = q.aciklama;
    feedbackBox.hidden = false;
    nextBtn.focus();
  }

  function showCompletionScreen() {
    caterpillarStage.hidden = true;
    butterflyStage.hidden = false;

    questionCard.hidden = true;
    completionCard.hidden = false;

    const rate =
      state.totalAttempts > 0
        ? Math.round((state.correctCount / state.totalAttempts) * 100)
        : 0;

    statAttempts.textContent = String(state.totalAttempts);
    statCorrect.textContent = String(state.correctCount);
    statWrong.textContent = String(state.wrongCount);
    statRate.textContent = `%${rate}`;

    playAgainBtn.focus();
  }

  function startNewGame() {
    state.filledCount = 0;
    state.totalAttempts = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.lastQuestionId = null;
    state.isAnswered = false;
    refillQueue();

    butterflyStage.hidden = true;
    caterpillarStage.hidden = false;
    completionCard.hidden = true;
    questionCard.hidden = false;

    caterpillarSvg.classList.remove("is-stepping", "is-stepping-back", "is-happy");
    updateCaterpillarVisual(null);
    renderQuestion();
  }

  nextBtn.addEventListener("click", () => {
    if (state.filledCount >= MAX_STEPS) {
      showCompletionScreen();
    } else {
      renderQuestion();
    }
  });

  restartBtn.addEventListener("click", startNewGame);
  playAgainBtn.addEventListener("click", startNewGame);

  // Başlat
  if (Array.isArray(QUESTIONS) && QUESTIONS.length > 0) {
    startNewGame();
  } else {
    questionText.textContent = "Soru verisi yüklenemedi. Lütfen questions.js dosyasını kontrol edin.";
  }
})();
