// Game State
let currentQuestionIndex = 0;
let currentTeam = 1; // 1 or 2
let team1Score = 0;
let team2Score = 0;
let strikes = 0;
let revealedAnswers = [];
let currentQuestion = null;

// DOM Elements
const questionText = document.getElementById('question-text');
const answerInput = document.getElementById('answer-input');
const submitButton = document.getElementById('submit-answer');
const revealButton = document.getElementById('reveal-answer');
const switchTeamButton = document.getElementById('switch-team');
const nextQuestionButton = document.getElementById('next-question');
const newGameButton = document.getElementById('new-game');
const currentTeamDisplay = document.getElementById('current-team-display');
const team1ScoreDisplay = document.getElementById('team1-score');
const team2ScoreDisplay = document.getElementById('team2-score');
const team1NameDisplay = document.getElementById('team1-name');
const team2NameDisplay = document.getElementById('team2-name');

// Initialize game
function initGame() {
    // Get team names (or use defaults)
    const team1Name = prompt("Enter Family 1 name:", "Family 1") || "Family 1";
    const team2Name = prompt("Enter Family 2 name:", "Family 2") || "Family 2";
    
    team1NameDisplay.textContent = team1Name;
    team2NameDisplay.textContent = team2Name;
    
    resetGame();
    loadQuestion();
}

// Reset game state
function resetGame() {
    currentQuestionIndex = 0;
    currentTeam = 1;
    team1Score = 0;
    team2Score = 0;
    strikes = 0;
    revealedAnswers = [];
    updateScoreboard();
    updateStrikes();
    updateCurrentTeam();
}

// Load a question
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }
    
    currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    
    // Reset answer display
    revealedAnswers = [];
    strikes = 0;
    updateStrikes();
    
    // Hide all answers
    for (let i = 1; i <= 8; i++) {
        const answerRow = document.getElementById(`answer-row-${i}`);
        const answerText = document.getElementById(`answer-${i}`);
        const answerPoints = document.getElementById(`points-${i}`);
        
        if (i <= currentQuestion.answers.length) {
            answerRow.style.display = 'flex';
            answerRow.classList.remove('revealed');
            answerText.textContent = '???';
            answerPoints.textContent = '?';
        } else {
            answerRow.style.display = 'none';
        }
    }
    
    answerInput.value = '';
    answerInput.focus();
    nextQuestionButton.disabled = false; // Always allow moving to next question
}

// Check if answer is correct (case-insensitive, partial match)
function checkAnswer(userAnswer) {
    if (!userAnswer || !currentQuestion) return null;
    
    const normalizedUserAnswer = userAnswer.trim().toLowerCase();
    
    for (let i = 0; i < currentQuestion.answers.length; i++) {
        const answer = currentQuestion.answers[i];
        const normalizedAnswer = answer.text.toLowerCase();
        
        // Check for exact match or if user answer contains the correct answer or vice versa
        if (normalizedUserAnswer === normalizedAnswer || 
            normalizedUserAnswer.includes(normalizedAnswer) ||
            normalizedAnswer.includes(normalizedUserAnswer)) {
            return i;
        }
    }
    
    return null;
}

// Reveal an answer
function revealAnswer(answerIndex) {
    if (revealedAnswers.includes(answerIndex)) {
        return false; // Already revealed
    }
    
    const answer = currentQuestion.answers[answerIndex];
    const answerRow = document.getElementById(`answer-row-${answerIndex + 1}`);
    const answerText = document.getElementById(`answer-${answerIndex + 1}`);
    const answerPoints = document.getElementById(`points-${answerIndex + 1}`);
    
    answerRow.classList.add('revealed');
    answerText.textContent = answer.text;
    answerPoints.textContent = answer.points;
    
    revealedAnswers.push(answerIndex);
    
    // Add points to current team
    if (currentTeam === 1) {
        team1Score += answer.points;
    } else {
        team2Score += answer.points;
    }
    
    updateScoreboard();
    
    return true;
}

// Submit answer
function submitAnswer() {
    const userAnswer = answerInput.value.trim();
    
    if (!userAnswer) {
        alert('Please enter an answer!');
        return;
    }
    
    const answerIndex = checkAnswer(userAnswer);
    
    if (answerIndex !== null) {
        // Correct answer
        if (revealAnswer(answerIndex)) {
            answerInput.value = '';
            answerInput.focus();
            
            // Check if all answers are revealed
            if (revealedAnswers.length === currentQuestion.answers.length) {
                alert('All answers revealed! Great job!');
            }
        } else {
            alert('That answer has already been revealed!');
        }
    } else {
        // Wrong answer - add strike
        strikes++;
        updateStrikes();
        answerInput.value = '';
        answerInput.focus();
        
        if (strikes >= 3) {
            alert('Three strikes! Switching teams...');
            switchTeam();
        }
    }
}

// Switch teams (automatic - resets strikes)
function switchTeam() {
    currentTeam = currentTeam === 1 ? 2 : 1;
    strikes = 0;
    updateStrikes();
    updateCurrentTeam();
}

// Manually switch teams (for button - keeps strikes)
function manualSwitchTeam() {
    currentTeam = currentTeam === 1 ? 2 : 1;
    updateCurrentTeam();
}

// Update scoreboard
function updateScoreboard() {
    team1ScoreDisplay.textContent = team1Score;
    team2ScoreDisplay.textContent = team2Score;
}

// Update strikes display
function updateStrikes() {
    for (let i = 1; i <= 3; i++) {
        const strikeElement = document.getElementById(`strike-${i}`);
        if (i <= strikes) {
            strikeElement.classList.add('active');
        } else {
            strikeElement.classList.remove('active');
        }
    }
}

// Update current team display
function updateCurrentTeam() {
    const teamName = currentTeam === 1 ? team1NameDisplay.textContent : team2NameDisplay.textContent;
    currentTeamDisplay.textContent = teamName;
}

// Move to next question
function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

// End game
function endGame() {
    let winner;
    if (team1Score > team2Score) {
        winner = team1NameDisplay.textContent;
    } else if (team2Score > team1Score) {
        winner = team2NameDisplay.textContent;
    } else {
        alert(`Game Over! It's a tie! Both teams scored ${team1Score} points!`);
        return;
    }
    
    alert(`Game Over! ${winner} wins with ${Math.max(team1Score, team2Score)} points!`);
}

// Event Listeners
submitButton.addEventListener('click', submitAnswer);
revealButton.addEventListener('click', () => {
    // Reveal next unrevealed answer
    for (let i = 0; i < currentQuestion.answers.length; i++) {
        if (!revealedAnswers.includes(i)) {
            revealAnswer(i);
            break;
        }
    }
});

switchTeamButton.addEventListener('click', manualSwitchTeam);

nextQuestionButton.addEventListener('click', nextQuestion);
newGameButton.addEventListener('click', () => {
    if (confirm('Start a new game? Current scores will be reset.')) {
        initGame();
    }
});

// Allow Enter key to submit
answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitAnswer();
    }
});

// Allow clicking on answer rows to reveal (for manual play)
for (let i = 1; i <= 8; i++) {
    const answerRow = document.getElementById(`answer-row-${i}`);
    answerRow.addEventListener('click', () => {
        const answerIndex = i - 1;
        if (answerIndex < currentQuestion.answers.length && !revealedAnswers.includes(answerIndex)) {
            revealAnswer(answerIndex);
        }
    });
}

// Initialize game on load
window.addEventListener('load', initGame);
