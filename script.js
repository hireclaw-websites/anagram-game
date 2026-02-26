// Anagram Game - Word list with 100+ words
const WORDS = [
    // Easy (3-4 letters)
    'CAT', 'DOG', 'BAT', 'RAT', 'HAT', 'MAT', 'SAT', 'FAT',
    'RUN', 'FUN', 'SUN', 'GUN', 'BUN', 'NUN', 'PUN',
    'BIG', 'DIG', 'FIG', 'GIG', 'JIG', 'PIG', 'RIG', 'WIG',
    'TOP', 'COP', 'HOP', 'MOP', 'POP', 'SOP',
    'BALL', 'CALL', 'FALL', 'HALL', 'MALL', 'TALL', 'WALL',
    'CARE', 'DARE', 'FARE', 'HARE', 'MARE', 'RARE', 'WARE',
    'FISH', 'DISH', 'WISH', 'WASH', 'DASH', 'CASH', 'BASH',
    'TIME', 'LIME', 'DIME', 'MIME', 'MATE', 'GATE', 'RATE',
    'FIRE', 'WIRE', 'TIRE', 'HIRE', 'MIRE', 'SIRE', 'DIRE',
    'LOVE', 'DOVE', 'COVE', 'MOVE', 'ROVE', 'WOVE',
    
    // Medium (5-6 letters)
    'APPLE', 'GRAPE', 'PEACH', 'MANGO', 'LEMON', 'MELON', 'BERRY',
    'HOUSE', 'MOUSE', 'SPOUSE', 'AROUSE', 'CAROUSE',
    'WATER', 'LATER', 'CATER', 'HATER', 'RATER', 'EATER',
    'EARTH', 'HEART', 'HATER', 'ATHER', 'HARET',
    'BRAIN', 'TRAIN', 'DRAIN', 'GRAIN', 'CHAIN', 'PLAIN',
    'LIGHT', 'NIGHT', 'FIGHT', 'MIGHT', 'RIGHT', 'SIGHT', 'TIGHT',
    'SOUND', 'ROUND', 'BOUND', 'FOUND', 'HOUND', 'MOUND', 'POUND',
    'PARTY', 'MARTY', 'CARTY', 'DARTY', 'HEARTY',
    'MUSIC', 'MAGIC', 'TRAGIC', 'COMIC', 'TOPIC', 'LOGIC',
    'DANCE', 'LANCE', 'TRANCE', 'FRANCE', 'PRANCE',
    'BEACH', 'PEACH', 'TEACH', 'LEACH', 'REACH', 'PREACH',
    'SMILE', 'WHILE', 'FILE', 'MILE', 'PILE', 'TILE', 'WILE',
    'WORLD', 'FURLED', 'CURLED', 'HURLED', 'WHIRLED',
    'POWER', 'TOWER', 'LOWER', 'FLOWER', 'BOWER', 'COWER', 'MOWER',
    'SPACE', 'TRACE', 'GRACE', 'BRACE', 'PLACE', 'FACE', 'RACE',
    'MONEY', 'HONEY', 'BONEY', 'PONEY', 'TONEY', 'GONEY',
    'HAPPY', 'SAPPY', 'NAPPY', 'ZAPPY', 'PAPPY', 'LAPPY',
    'GREEN', 'QUEEN', 'SCREEN', 'BETWEEN', 'SEEN', 'KEEN',
    'BLACK', 'SLACK', 'TRACK', 'CRACK', 'STACK', 'SNACK', 'WHACK',
    'WHITE', 'WRITE', 'BRITE', 'TRITE', 'FRITE', 'GRITE',
    'BROWN', 'CROWN', 'DROWN', 'FROWN', 'GROWN', 'CLOWN',
    'TABLE', 'CABLE', 'FABLE', 'GABLE', 'SABLE', 'ABLE',
    'CHAIR', 'CHAIR', 'HAIR', 'FAIR', 'PAIR', 'LAIR', 'MAIR',
    'PHONE', 'STONE', 'BONE', 'CONE', 'TONE', 'ZONE', 'PRONE',
    'PAPER', 'TAPER', 'CAPER', 'RAPER', 'VAPER', 'DAPER',
    'GLASS', 'CLASS', 'MASS', 'PASS', 'LASS', 'SASS', 'BASS',
    
    // Hard (7+ letters)
    'PICTURE', 'MIXTURE', 'FIXTURE', 'LECTURE', 'STRUCTURE',
    'COUNTRY', 'JOURNEY', 'ATTORNEY', 'CHIMNEY', 'HONEY',
    'THOUGHT', 'BROUGHT', 'FOUGHT', 'SOUGHT', 'ROUGH', 'TOUGH',
    'FRIENDS', 'TRENDS', 'SENDS', 'BENDS', 'LENDS', 'MENDS',
    'BROTHER', 'MOTHER', 'FATHER', 'OTHER', 'POTHER', 'BOTHER',
    'SISTERS', 'MISTERS', 'LISTERS', 'TWISTERS', 'BLISTERS',
    'PROGRAM', 'GRAM', 'Cram', 'PRAM', 'DRAM', 'TRAM',
    'COMPUTER', 'COMMUTER', 'PERMUTE', 'COMPUTE', 'POLLUTE',
    'KEYBOARD', 'KEYBOARDS', 'BOARD', 'ABOARD', 'HOARD',
    'MONITOR', 'SENIOR', 'JUNIOR', 'INFERIOR', 'SUPERIOR',
    'INTERNET', 'INTERN', 'TINTERN', 'PATTERN', 'MATTERN',
    'BROWSER', 'BOWSER', 'DOWSER', 'COWERS', 'FLOWERS',
    'WEBSITE', 'BESIDE', 'INSIDE', 'OUTSIDE', 'RESIDE',
    'NETWORK', 'NETWROK', 'WORKNET', 'TOWNERS', 'GROWNET',
    'DIGITAL', 'TAILING', 'RAILING', 'SAILING', 'MAILING',
    'VIRTUAL', 'RITUAL', 'ACTUAL', 'FACTUAL', 'TACTUAL',
    'MESSAGE', 'MASSAGE', 'PASSAGE', 'CABBAGE', 'BAGGAGE',
    'PROJECT', 'SUBJECT', 'OBJECT', 'REJECT', 'INJECT',
    'SERVICE', 'DEVICE', 'ICE', 'RICE', 'NICE', 'DICE',
    'BUSINESS', 'BUSINES', 'BUSSINESS', 'BUSYNESS',
    'SOLUTION', 'SOLUTIONS', 'RESOLUTION', 'EVOLUTION',
    'QUESTION', 'QUESTIONS', 'SUGGESTION', 'DIGESTION',
    'ANSWER', 'ANSWERS', 'DANCERS', 'PRANCERS', 'GLANCERS',
    'PROBLEM', 'PROBLEMS', 'EMBROIL', 'TREMOLO', 'BLOOMER',
    'EXAMPLE', 'EXAMPLES', 'AMPLE', 'TRAMPLE', 'PREAMBLE',
    'PROCESS', 'CROSSES', 'LOSSES', 'BOSSES', 'MOSSES',
    'SYSTEM', 'SYSTEMS', 'SYSTEMIC', 'EMOTIONS', 'MOTIONS',
    'CONTROL', 'CONTROLS', 'PATROLS', 'PETROLS', 'METROLS',
    'FORWARD', 'TOWARD', 'AWARD', 'REWARD', 'SWARD',
    'THROUGH', 'THOUGH', 'BOUGH', 'DOUGH', 'OUGH', 'COUGH',
    'BETWEEN', 'TWEENS', 'QUEENS', 'SCREENS', 'GREEN',
    'WITHOUT', 'WITH', 'OUT', 'SHOUT', 'SPOUT', 'SNOUT',
    'ANOTHER', 'OTHER', 'BOTHER', 'MOTHER', 'POTHER',
    'AGAINST', 'GAINS', 'STAINS', 'TRAINS', 'DRAINS',
    'HOWEVER', 'WHEREVER', 'WHENEVER', 'FOREVER', 'CLEVER',
    'BECAUSE', 'CAUSE', 'PAUSE', 'APPLAUSE', 'CLAUSE',
    'THROUGH', 'THREW', 'GREW', 'CREW', 'SCREW', 'SHREW',
    'BELIEVE', 'LIEVE', 'LEAVE', 'HEAVE', 'WEAVE', 'SLEEVE',
    'TOGETHER', 'GETHER', 'FEATHER', 'LEATHER', 'WEATHER',
    'NOTHING', 'THING', 'BRING', 'SPRING', 'STRING', 'STING',
    'SOMEONE', 'SOME', 'HOME', 'COME', 'DOME', 'ROME',
    'ANYTHING', 'THING', 'BRING', 'SING', 'RING', 'KING',
    'EVERYONE', 'VERY', 'EVERY', 'EVERYONE', 'EVERYDAY'
];

// Game state
let currentWord = '';
let scrambledWord = '';
let score = 0;
let streak = 0;
let timerMode = false;
let timerInterval = null;
let timeLeft = 30;
let hintUsed = false;
let usedWords = new Set();

// DOM elements
const scrambledWordEl = document.getElementById('scrambledWord');
const answerInput = document.getElementById('answerInput');
const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const timerEl = document.getElementById('timer');
const hintTextEl = document.getElementById('hint');
const feedbackEl = document.getElementById('feedback');
const timerToggle = document.getElementById('timerToggle');

// Initialize game
function init() {
    loadNewWord();
    setupEventListeners();
    answerInput.focus();
}

// Shuffle word ensuring it's different from original
function scrambleWord(word) {
    let shuffled;
    do {
        const letters = word.split('');
        for (let i = letters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [letters[i], letters[j]] = [letters[j], letters[i]];
        }
        shuffled = letters.join('');
    } while (shuffled === word && word.length > 1);
    return shuffled;
}

// Get random unused word
function getRandomWord() {
    const availableWords = WORDS.filter(w => !usedWords.has(w));
    if (availableWords.length === 0) {
        usedWords.clear();
        return WORDS[Math.floor(Math.random() * WORDS.length)];
    }
    return availableWords[Math.floor(Math.random() * availableWords.length)];
}

// Load new word
function loadNewWord() {
    currentWord = getRandomWord();
    usedWords.add(currentWord);
    scrambledWord = scrambleWord(currentWord);
    scrambledWordEl.textContent = scrambledWord;
    
    hintUsed = false;
    hintTextEl.textContent = 'Press "Show Hint" for first letter';
    hintTextEl.classList.remove('revealed');
    
    answerInput.value = '';
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    
    if (timerMode) {
        resetTimer();
    }
    
    answerInput.focus();
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    timerEl.textContent = timeLeft + 's';
    timerEl.className = '';
    startTimer();
}

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft + 's';
        
        if (timeLeft <= 10) {
            timerEl.classList.add('low');
        } else if (timeLeft <= 20) {
            timerEl.classList.add('running');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

// Handle timeout
function handleTimeout() {
    streak = 0;
    updateStats();
    showFeedback(`Time's up! The word was: ${currentWord}`, 'error');
    setTimeout(loadNewWord, 2000);
}

// Check answer
function checkAnswer() {
    const userAnswer = answerInput.value.trim().toUpperCase();
    
    if (!userAnswer) {
        showFeedback('Please enter a word!', 'error');
        return;
    }
    
    if (userAnswer === currentWord) {
        // Correct!
        let points = currentWord.length * 10;
        if (!hintUsed) points += 5;
        streak++;
        
        // Streak bonus
        if (streak >= 3) {
            points += streak * 5;
        }
        
        score += points;
        updateStats();
        showFeedback(`Correct! +${points} points${streak >= 3 ? ` (${streak}x streak!)` : ''}`, 'success');
        
        if (timerMode) {
            clearInterval(timerInterval);
        }
        
        setTimeout(loadNewWord, 1500);
    } else {
        // Wrong
        streak = 0;
        updateStats();
        showFeedback('Try again!', 'error');
        answerInput.value = '';
        answerInput.focus();
    }
}

// Show hint
function showHint() {
    if (!hintUsed) {
        hintTextEl.textContent = `First letter: ${currentWord[0]} (${currentWord.length} letters)`;
        hintTextEl.classList.add('revealed');
        hintUsed = true;
        score = Math.max(0, score - 5);
        updateStats();
        showFeedback('Hint used (-5 points)', 'hint');
        answerInput.focus();
    }
}

// Skip word
function skipWord() {
    streak = 0;
    showFeedback(`Skipped! The word was: ${currentWord}`, 'hint');
    if (timerMode) {
        clearInterval(timerInterval);
    }
    setTimeout(loadNewWord, 1500);
}

// Show feedback
function showFeedback(message, type) {
    feedbackEl.textContent = message;
    feedbackEl.className = 'feedback ' + type;
}

// Update stats display
function updateStats() {
    scoreEl.textContent = score;
    streakEl.textContent = streak;
}

// Setup event listeners
function setupEventListeners() {
    // Submit button
    document.getElementById('submitBtn').addEventListener('click', checkAnswer);
    
    // Hint button
    document.getElementById('hintBtn').addEventListener('click', showHint);
    
    // Skip button
    document.getElementById('skipBtn').addEventListener('click', skipWord);
    
    // New game button
    document.getElementById('newGameBtn').addEventListener('click', () => {
        score = 0;
        streak = 0;
        usedWords.clear();
        updateStats();
        loadNewWord();
        showFeedback('New game started!', 'success');
    });
    
    // Timer toggle
    timerToggle.addEventListener('change', (e) => {
        timerMode = e.target.checked;
        if (timerMode) {
            resetTimer();
        } else {
            clearInterval(timerInterval);
            timerEl.textContent = '--';
            timerEl.className = '';
        }
    });
    
    // Enter key to submit
    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
}

// Start game when DOM is ready
document.addEventListener('DOMContentLoaded', init);
