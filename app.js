const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');
const targetArea = document.getElementById('target-area');
const gameUI = document.getElementById('game-ui');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('final-score');
const accuracyEl = document.getElementById('accuracy');
const hitsEl = document.getElementById('hits');
const missesEl = document.getElementById('misses');
const difficultySelect = document.getElementById('difficulty');

let score = 0;
let hits = 0;
let totalClicks = 0;
let timeLeft = 30;
let gameInterval;
let targetInterval;

const configs = {
    easy: { size: 60, speed: 1200 },
    medium: { size: 40, speed: 800 },
    hard: { size: 25, speed: 600 }
};

function startGame() {
    score = 0;
    hits = 0;
    totalClicks = 0;
    timeLeft = 30;
    
    const config = configs[difficultySelect.value];

    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    gameUI.classList.remove('hidden');
    targetArea.classList.remove('hidden');

    updateUI();

    gameInterval = setInterval(() => {
        timeLeft--;
        updateUI();
        if (timeLeft <= 0) endGame();
    }, 1000);

    targetInterval = setInterval(() => {
        spawnTarget(config.size);
    }, config.speed);

    spawnTarget(config.size);
}

function spawnTarget(size) {
    const target = document.createElement('div');
    target.classList.add('target');
    
    const maxX = targetArea.clientWidth - size;
    const maxY = targetArea.clientHeight - size;
    
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    target.style.width = `${size}px`;
    target.style.height = `${size}px`;
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;

    target.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        hits++;
        score += 100;
        totalClicks++;
        target.remove();
        updateUI();
    });

    targetArea.appendChild(target);

    // Target disappears after a set time if not clicked
    setTimeout(() => {
        if (target.parentElement) {
            target.remove();
        }
    }, 1500);
}

function handleMiss() {
    totalClicks++;
    updateUI();
}

targetArea.addEventListener('mousedown', handleMiss);

function updateUI() {
    timerEl.innerText = timeLeft;
    scoreEl.innerText = score;
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(targetInterval);
    
    targetArea.innerHTML = '';
    gameUI.classList.add('hidden');
    targetArea.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const accuracy = totalClicks === 0 ? 0 : Math.round((hits / totalClicks) * 100);
    
    finalScoreEl.innerText = score;
    hitsEl.innerText = hits;
    missesEl.innerText = totalClicks - hits;
    accuracyEl.innerText = `${accuracy}%`;
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);