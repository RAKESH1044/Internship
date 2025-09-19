(() => {
  // questions.ts
  var questions = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote the play 'Romeo and Juliet'?",
      options: [
        "Charles Dickens",
        "William Shakespeare",
        "Mark Twain",
        "Leo Tolstoy",
      ],
      answer: "William Shakespeare",
    },
    {
      question: "What is the largest mammal in the world?",
      options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
      answer: "Blue Whale",
    },
    {
      question: "Which element has the chemical symbol 'O'?",
      options: ["Oxygen", "Gold", "Iron", "Silver"],
      answer: "Oxygen",
    },
  ];

  // src/index.ts
  document.addEventListener("DOMContentLoaded", () => {
    function updateHighScoreBanner() {
      const highScoreBanner = document.getElementById("highScoreBanner");
      const highScore = localStorage.getItem("quizScore");
      if (highScoreBanner && highScore) {
        highScoreBanner.classList.add("hg-score");
        highScoreBanner.textContent = ` Your Highest Score: ${highScore}`;
      }
    }
    updateHighScoreBanner();
    const form = document.getElementById("loginForm");
    if (form) {
      let validatePasswordChecklist = function (password) {
        const hasLower = /[a-z]/.test(password);
        const hasUpper = /[A-Z]/.test(password);
        const hasDigit = /\d/.test(password);
        const hasSpecial = /[!@#$%^&*()_+{}\[\]:;'<>,.?/~|\-]/.test(password);
        const isValidLength = password.length >= 7;
        const isWithinMaxLength = password.length <= 12;
        checklistItems.lowercase.style.color = hasLower ? "green" : "red";
        checklistItems.uppercase.style.color = hasUpper ? "green" : "red";
        checklistItems.digit.style.color = hasDigit ? "green" : "red";
        checklistItems.special.style.color = hasSpecial ? "green" : "red";
        checklistItems.length.style.color = isValidLength ? "green" : "red";
        if (checklistItems.maxLength) {
          checklistItems.maxLength.style.color = isWithinMaxLength
            ? "green"
            : "red";
        }
        const checklistContainer = document.getElementById("passwordChecklist");
        const allValid =
          hasLower &&
          hasUpper &&
          hasDigit &&
          hasSpecial &&
          isValidLength &&
          isWithinMaxLength;
        if (checklistContainer) {
          checklistContainer.style.display = allValid ? "none" : "block";
        }
      };
      const usernameInput = document.getElementById("username");
      const passwordInput = document.getElementById("password");
      const usernameError = document.getElementById("usernameError");
      const passwordError = document.getElementById("passwordError");
      const passwordChecklist = document.getElementById("passwordChecklist");
      const checklistItems = {
        lowercase: document.getElementById("lowercase"),
        uppercase: document.getElementById("uppercase"),
        digit: document.getElementById("digit"),
        special: document.getElementById("special"),
        length: document.getElementById("length"),
        maxLength: document.getElementById("maxLength"),
      };
      usernameInput.addEventListener("input", () => {
        usernameError.textContent = "";
        if (usernameInput.value.length > 14) {
          usernameError.textContent = "Username must not exceed 14 characters.";
        } else if (
          usernameInput.value.length > 0 &&
          usernameInput.value.length < 7
        ) {
          usernameError.textContent = "Username must be at least 7 characters.";
        }
      });
      passwordInput.addEventListener("input", () => {
        passwordError.textContent = "";
        validatePasswordChecklist(passwordInput.value);
      });
      passwordInput.addEventListener("focus", () => {
        passwordChecklist.classList.add("show");
        validatePasswordChecklist(passwordInput.value);
      });
      passwordInput.addEventListener("blur", () => {
        passwordChecklist.classList.remove("show");
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        usernameError.textContent = "";
        passwordError.textContent = "";
        let valid = true;
        if (!username) {
          usernameError.textContent = "Username is required.";
          valid = false;
        } else if (username.length < 7 || username.length > 14) {
          usernameError.textContent =
            "Username must be between 7 and 14 characters.";
          valid = false;
        }
        if (!password) {
          passwordError.textContent = "Password is required.";
          valid = false;
        } else {
          const passwordErrors = [];
          if (password.length < 7) {
            passwordErrors.push("Password must be at least 7 characters.");
          }
          if (password.length > 12) {
            passwordErrors.push("Password must not exceed 12 characters.");
          }
          if (!/[a-z]/.test(password)) {
            passwordErrors.push("Must include a lowercase letter.");
          }
          if (!/[A-Z]/.test(password)) {
            passwordErrors.push("Must include an uppercase letter.");
          }
          if (!/\d/.test(password)) {
            passwordErrors.push("Must include a digit.");
          }
          if (!/[!@#$%^&*()_+{}\[\]:;'<>,.?/~|\-]/.test(password)) {
            passwordErrors.push("Must include a special character.");
          }
          if (passwordErrors.length > 0) {
            passwordError.textContent = passwordErrors.join(" ");
            valid = false;
          }
        }
        if (!valid) return;
        document.cookie = `Login=true; path=/`;
        const cookies = document.cookie.split(";");
        let isLogin = null;
        for (const cookie of cookies) {
          const [key, value] = cookie.trim().split("=");
          if (key === "Login") {
            isLogin = value;
            break;
          }
        }
        if (isLogin) {
          console.log("hello");
          window.location.href = "quiz.html";
        }
      });
    }
    const logoutBtn = document.querySelector(".logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        document.cookie =
          "Login=; path=/; expires=Thu, 01 Jan 2024 00:00:00 UTC;";
        localStorage.removeItem("quizScore");
        window.location.href = "index.html";
      });
    }
    const Question_container = document.querySelector(".Questions");
    const startBtn = document.getElementById("startquiz");
    const nextBtn = document.getElementById("nextBtn");
    let currentQuestionIndex = 0;
    let score = 0;
    startBtn?.addEventListener("click", () => {
      startBtn.classList.add("hidden");
      Question_container.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
      currentQuestionIndex = 0;
      score = 0;
      showQuestion(currentQuestionIndex);
    });
    nextBtn?.addEventListener("click", () => handleNextQuestion());
    function handleNextQuestion(skipValidation = false) {
      if (window.countdownInterval) {
        clearInterval(window.countdownInterval);
      }
      const selectedOption = document.querySelector(
        'input[name="option"]:checked',
      );
      const currentQuestion = questions[currentQuestionIndex];
      if (!currentQuestion) return;
      const selectedAnswer = selectedOption?.value;
      const correctAnswer = currentQuestion.answer;
      if (selectedAnswer === correctAnswer) {
        score += 100;
      }
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion(currentQuestionIndex);
      } else {
        const previousHighScore = parseInt(
          localStorage.getItem("quizScore") || "0",
        );
        if (score > previousHighScore) {
          localStorage.setItem("quizScore", score.toString());
        }
        updateHighScoreBanner();
        Question_container.innerHTML = `
        <h2>Congratulations! Quiz Completed!</h2>
        <p>Your final score is: <strong>${score}</strong> out of ${questions.length * 100}</p>
        <button id="restartBtn">Restart Quiz</button>
      `;
        nextBtn.classList.add("hidden");
        const restartBtn = document.getElementById("restartBtn");
        restartBtn?.addEventListener("click", () => {
          if (window.countdownInterval) {
            clearInterval(window.countdownInterval);
          }
          currentQuestionIndex = 0;
          score = 0;
          Question_container.classList.remove("hidden");
          nextBtn.classList.remove("hidden");
          updateHighScoreBanner();
          showQuestion(currentQuestionIndex);
          restartBtn.remove();
        });
      }
    }
    function showQuestion(index) {
      const data = questions[index];
      if (!data) return;
      if (window.countdownInterval) {
        clearInterval(window.countdownInterval);
      }
      let timeLeft = 20;
      const timerDisplay = document.createElement("div");
      timerDisplay.style.fontWeight = "bold";
      timerDisplay.style.marginBottom = "10px";
      timerDisplay.textContent = `Time left: ${timeLeft} seconds`;
      Question_container.innerHTML = "";
      Question_container.appendChild(timerDisplay);
      const questionHTML = document.createElement("div");
      questionHTML.innerHTML = `
      <h3>Q${index + 1}: ${data.question}</h3>
      ${data.options
        .map(
          (option) => `
        <label class="option">
          <input type="radio" name="option" value="${option}"> ${option}
        </label>
      `,
        )
        .join("")}
    `;
      Question_container.appendChild(questionHTML);
      window.countdownInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time left: ${timeLeft} seconds`;
        if (timeLeft <= 0) {
          clearInterval(window.countdownInterval);
          timerDisplay.textContent = "Time's up!";
          handleNextQuestion(true);
        }
      }, 1e3);
    }
  });
})();
