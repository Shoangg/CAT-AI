// Global variables
let currentSection = '';
let questions = [];
let currentQuestion = 0;
let userAnswers = [];
let timeLeft = 2400; // 40 minutes in seconds
let timerInterval;

// Free AI API configuration
const API_KEY = 'hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'; // Get free token from huggingface.co
const API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';

// Question templates for each section
const questionTemplates = {
    VARC: [
        "Reading Comprehension based on business and economics",
        "Para jumbles and sentence completion",
        "Vocabulary and word usage",
        "Critical reasoning and inference"
    ],
    DILR: [
        "Data interpretation from charts and graphs",
        "Logical reasoning puzzles and arrangements", 
        "Blood relations and coding-decoding",
        "Syllogisms and logical deductions"
    ],
    QA: [
        "Arithmetic problems involving percentages",
        "Algebra and number systems",
        "Geometry and mensuration",
        "Time, speed and distance problems"
    ]
};

// Free question generation (fallback when API fails)
const sampleQuestions = {
    VARC: [
        {
            question: "Choose the word most similar in meaning to 'CANDID':",
            options: ["A) Honest", "B) Sweet", "C) Bitter", "D) Harsh"],
            correct: 0
        },
        {
            question: "Complete the analogy: BIRD : FLY :: FISH : ?",
            options: ["A) Water", "B) Swim", "C) Fins", "D) Ocean"],
            correct: 1
        },
        // Add more sample questions...
    ],
    DILR: [
        {
            question: "If in a code language, 'DELHI' is written as 'CCIDD', how is 'MUMBAI' written?",
            options: ["A) LTKZAH", "B) NVNCBJ", "C) MRMABH", "D) LTLAZH"],
            correct: 0
        }
    ],
    QA: [
        {
            question: "What is 25% of 80?",
            options: ["A) 15", "B) 20", "C) 25", "D) 30"],
            correct: 1
        },
        {
            question: "If a train travels at 60 km/hr for 3 hours, what distance does it cover?",
            options: ["A) 160 km", "B) 180 km", "C) 200 km", "D) 220 km"],
            correct: 1
        }
    ]
};

// Start test function
async function startTest(section) {
    currentSection = section;
    document.getElementById('sectionSelect').style.display = 'none';
    document.getElementById('loading').style.display = 'block';
    
    try {
        // Try to generate questions with AI (you can implement this later)
        questions = await generateQuestions(section);
    } catch (error) {
        // Fallback to sample questions
        questions = generateSampleQuestions(section);
    }
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('testContainer').style.display = 'block';
    
    startTimer();
    displayQuestion();
}

// Generate sample questions (free fallback)
function generateSampleQuestions(section) {
    const baseQuestions = sampleQuestions[section] || sampleQuestions.QA;
    const generatedQuestions = [];
    
    // Generate 22 questions by repeating and modifying base questions
    for (let i = 0; i < 22; i++) {
        const baseQ = baseQuestions[i % baseQuestions.length];
        generatedQuestions.push({
            ...baseQ,
            id: i + 1
        });
    }
    
    return generatedQuestions;
}

// Future: AI question generation function
async function generateQuestions(section) {
    // This will use free APIs like Hugging Face
    // For now, return sample questions
    return generateSampleQuestions(section);
}

// Display current question
function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionText').innerHTML = question.question;
    document.getElementById('questionCounter').innerHTML = `Question ${currentQuestion + 1} of ${questions.length}`;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = option;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Reset next button
    document.getElementById('nextBtn').disabled = true;
}

// Select option
function selectOption(selectedIndex) {
    // Remove previous selections
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Add selection to clicked option
    document.querySelectorAll('.option')[selectedIndex].classList.add('selected');
    
    // Store answer
    userAnswers[currentQuestion] = selectedIndex;
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Next question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion >= questions.length) {
        endTest();
    } else {
        displayQuestion();
    }
}

// Timer functionality
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        document.getElementById('timer').innerHTML = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

// End test
function endTest() {
    clearInterval(timerInterval);
    
    // Calculate score
    let correct = 0;
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correct++;
        }
    });
    
    const percentage = Math.round((correct / questions.length) * 100);
    
    document.getElementById('testContainer').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    
    document.getElementById('scoreDisplay').innerHTML = `
        <h3>Your Score: ${correct}/${questions.length}</h3>
        <p>Percentage: ${percentage}%</p>
        <p>Section: ${currentSection}</p>
    `;
}

// Restart test
function restartTest() {
    currentQuestion = 0;
    userAnswers = [];
    timeLeft = 2400;
    
    document.getElementById('results').style.display = 'none';
    document.getElementById('sectionSelect').style.display = 'block';
}
