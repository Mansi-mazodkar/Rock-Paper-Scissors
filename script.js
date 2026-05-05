let playerScore = 0;
let computerScore = 0;
let gameInProgress = false;

const choices = ['rock', 'paper', 'scissors'];
const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };

document.getElementById('rock').addEventListener('click', () => playGame('rock'));
document.getElementById('paper').addEventListener('click', () => playGame('paper'));
document.getElementById('scissors').addEventListener('click', () => playGame('scissors'));
document.getElementById('reset').addEventListener('click', resetScore);

function playGame(playerChoice) {
    if (gameInProgress) return;
    gameInProgress = true;
    
    // Disable all buttons during animation
    document.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);
    
    // Show player choice immediately
    const playerChoiceElement = document.getElementById('player-choice');
    playerChoiceElement.textContent = emojis[playerChoice];
    playerChoiceElement.style.animation = 'none';
    setTimeout(() => playerChoiceElement.style.animation = 'flip 0.6s ease-out', 10);
    
    // Animate computer thinking
    const computerChoiceElement = document.getElementById('computer-choice');
    computerChoiceElement.textContent = '🤔';
    computerChoiceElement.style.animation = 'none';
    setTimeout(() => computerChoiceElement.style.animation = 'pulse 0.4s ease-in-out infinite', 10);
    
    // Wait for thinking animation
    setTimeout(() => {
        const computerChoice = choices[Math.floor(Math.random() * choices.length)];
        
        // Reveal computer choice with animation
        computerChoiceElement.style.animation = 'none';
        computerChoiceElement.textContent = emojis[computerChoice];
        setTimeout(() => computerChoiceElement.style.animation = 'flip 0.6s ease-out', 10);
        
        // Determine and display result
        setTimeout(() => {
            const result = determineWinner(playerChoice, computerChoice);
            displayResult(result);
            updateScore(result);
            
            // Re-enable buttons
            setTimeout(() => {
                document.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
                gameInProgress = false;
            }, 800);
        }, 600);
    }, 1500);
}

function determineWinner(player, computer) {
    if (player === computer) {
        return 'It\'s a tie!';
    } else if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'You win!';
    } else {
        return 'Computer wins!';
    }
}

function displayResult(result) {
    const resultElement = document.getElementById('result');
    resultElement.textContent = result;
    resultElement.className = 'result-message';
    
    if (result === 'You win!') {
        resultElement.classList.add('win');
    } else if (result === 'Computer wins!') {
        resultElement.classList.add('lose');
    } else {
        resultElement.classList.add('tie');
    }
}

function updateScore(result) {
    const playerScoreElement = document.getElementById('player-score');
    const computerScoreElement = document.getElementById('computer-score');
    
    if (result === 'You win!') {
        playerScore++;
        playerScoreElement.style.animation = 'none';
        setTimeout(() => playerScoreElement.style.animation = 'pulse 0.6s ease-out', 10);
    } else if (result === 'Computer wins!') {
        computerScore++;
        computerScoreElement.style.animation = 'none';
        setTimeout(() => computerScoreElement.style.animation = 'pulse 0.6s ease-out', 10);
    }
    
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
}

function resetScore() {
    playerScore = 0;
    computerScore = 0;
    gameInProgress = false;
    
    const playerScoreElement = document.getElementById('player-score');
    const computerScoreElement = document.getElementById('computer-score');
    playerScoreElement.style.animation = 'none';
    computerScoreElement.style.animation = 'none';
    
    setTimeout(() => {
        playerScoreElement.style.animation = 'pulse 0.6s ease-out';
        computerScoreElement.style.animation = 'pulse 0.6s ease-out';
    }, 10);
    
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    document.getElementById('player-choice').textContent = '-';
    document.getElementById('computer-choice').textContent = '-';
    const resultElement = document.getElementById('result');
    resultElement.textContent = '';
    resultElement.className = '';
    
    // Re-enable all buttons
    document.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
}