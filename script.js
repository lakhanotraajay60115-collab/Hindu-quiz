// script.js

const ROUND_SIZE = 5;
let currentLang = 'gu';
let currentRound = 0;
let currentQuestionIndex = 0;
let roundScore = 0;
let availableQuestions = []; // પ્રશ્નો રિપીટ ન થાય તે માટે

// --- ૧. ક્વિઝ ડેટા (કુલ 10 પ્રશ્નો) ---
// Note: More questions can be added to the quizData object.
const quizData = {
    // 10 questions for two full rounds
    q1: { gu: { q: "ભગવાન શિવનું અન્ય કયું નામ છે?", options: ["વિષ્ણુ", "બ્રહ્મા", "મહાદેવ", "ઇન્દ્ર"], answer: "મહાદેવ" }, hi: { q: "भगवान शिव का दूसरा नाम क्या है?", options: ["विष्णु", "ब्रह्मा", "महादेव", "इंद्र"], answer: "महादेव" }, en: { q: "What is another name for Lord Shiva?", options: ["Vishnu", "Brahma", "Mahadev", "Indra"], answer: "Mahadev" } },
    q2: { gu: { q: "મહાભારત મહાકાવ્ય કોણે લખ્યું?", options: ["વાલ્મીકિ", "વેદ વ્યાસ", "તુલસીદાસ", "કબીર"], answer: "વેદ વ્યાસ" }, hi: { q: "महाभारत महाकाव्य किसने लिखा?", options: ["वाल्मीकि", "वेद व्यास", "तुलसीदास", "कबीर"], answer: "वेद व्यास" }, en: { q: "Who wrote the epic Mahabharata?", options: ["Valmiki", "Ved Vyas", "Tulsidas", "Kabir"], answer: "Ved Vyas" } },
    q3: { gu: { q: "હિંદુ ધર્મમાં જ્ઞાનની દેવી કોણ છે?", options: ["લક્ષ્મી", "દુર્ગા", "સરસ્વતી", "પાર્વતી"], answer: "સરસ્વતી" }, hi: { q: "हिंदू धर्म में ज्ञान की देवी कौन हैं?", options: ["लक्ष्मी", "दुर्गा", "सरस्वती", "पार्वती"], answer: "सरस्वती" }, en: { q: "Who is the Goddess of Knowledge in Hinduism?", options: ["Lakshmi", "Durga", "Saraswati", "Parvati"], answer: "Saraswati" } },
    q4: { gu: { q: "ભગવાન રામની પત્નીનું નામ શું છે?", options: ["રાધા", "દ્રૌપદી", "સીતા", "મીરા"], answer: "સીતા" }, hi: { q: "भगवान राम की पत्नी का नाम क्या है?", options: ["राधा", "द्रौपदी", "सीता", "मीरा"], answer: "સીતા" }, en: { q: "What is the name of Lord Rama's wife?", options: ["Radha", "Draupadi", "Sita", "Meera"], answer: "Sita" } },
    q5: { gu: { q: "કુલ કેટલા વેદો છે?", options: ["બે", "ત્રણ", "ચાર", "પાંચ"], answer: "ચાર" }, hi: { q: "कुल कितने वेद हैं?", options: ["दो", "तीन", "चार", "पाँच"], answer: "चार" }, en: { q: "How many Vedas are there in total?", options: ["Two", "Three", "Four", "Five"], answer: "Four" } },
    q6: { gu: { q: "ધન અને સમૃદ્ધિના દેવી કોણ છે?", options: ["સરસ્વતી", "લક્ષ્મી", "કાળી", "ગંગા"], answer: "લક્ષ્મી" }, hi: { q: "धन और समृद्धि की देवी कौन हैं?", options: ["सरस्वती", "लक्ष्मी", "काली", "गंगा"], answer: "लक्ष्मी" }, en: { q: "Who is the Goddess of wealth and prosperity?", options: ["Saraswati", "Lakshmi", "Kali", "Ganga"], answer: "Lakshmi" } },
    q7: { gu: { q: "ભગવાન શ્રી કૃષ્ણ એ કોના અવતાર છે?", options: ["બ્રહ્મા", "વિષ્ણુ", "શિવ", "ઇન્દ્ર"], answer: "વિષ્ણુ" }, hi: { q: "भगवान श्री कृष्ण किसके अवतार हैं?", options: ["ब्रह्मा", "विष्णु", "शिव", "इंद्र"], answer: "विष्णु" }, en: { q: "Lord Shri Krishna is an avatar of which God?", options: ["Brahma", "Vishnu", "Shiva", "Indra"], answer: "Vishnu" } },
    q8: { gu: { q: "ભગવાન ગણેશનું વાહન કયું છે?", options: ["હાથી", "સિંહ", "ઉંદર (મૂષક)", "મોર"], answer: "ઉંદર (મૂષક)" }, hi: { q: "भगवान गणेश का वाहन क्या है?", options: ["हाथी", "सिंह", "चूहा (मूषक)", "मोर"], answer: "चूहा (मूषक)" }, en: { q: "What is the vehicle of Lord Ganesha?", options: ["Elephant", "Lion", "Mouse (Mushak)", "Peacock"], answer: "Mouse (Mushak)" } },
    q9: { gu: { q: "ભગવદ ગીતા કયા મહાકાવ્યનો એક ભાગ છે?", options: ["રામાયણ", "મહાભારત", "પુરાણ", "ઉપનિષદ"], answer: "મહાભારત" }, hi: { q: "भगवद गीता किस महाकाव्य का एक भाग है?", options: ["रामायण", "महाभारत", "पुराण", "उपनिषद"], answer: "महाभारत" }, en: { q: "The Bhagavad Gita is a part of which epic?", options: ["Ramayana", "Mahabharata", "Purana", "Upanishad"], answer: "Mahabharata" } },
    q10: { gu: { q: "ભગવાન સૂર્યનું અન્ય કયું નામ છે?", options: ["વરુણ", "અગ્નિ", "આદિત્ય", "વાયુ"], answer: "આદિત્ય" }, hi: { q: "भगवान सूर्य का दूसरा नाम क्या है?", options: ["वरुण", "अग्नि", "आदित्य", "वायु"], answer: "आदित्य" }, en: { q: "What is another name for Lord Surya?", options: ["Varuna", "Agni", "Aditya", "Vayu"], answer: "Aditya" } },
};

// --- ૨. ભાષાંતર ડેટા (UI ઘટકો માટે) ---
const uiText = {
    gu: {
        title: "ધાર્મિક ક્વિઝ", langLabel: "ભાષા પસંદ કરો:", startMessage: "ક્વિઝ શરૂ કરવા માટે તૈયાર છો?",
        startButton: "ક્વિઝ શરૂ કરો", progress: (current) => `પ્રશ્ન ${current}/${ROUND_SIZE}`,
        roundInfo: (round) => `રાઉન્ડ: ${round}`, nextButton: "આગળનો પ્રશ્ન",
        roundScore: (score) => `રાઉન્ડ સ્કોર: ${score}/${ROUND_SIZE}`, nextRoundButton: "આગળનો રાઉન્ડ શરૂ કરો",
        resultGood: "ખૂબ સારું પ્રદર્શન! તમે જ્ઞાની છો.",
        resultAverage: "સારું પ્રદર્શન. ચાલો આગળના રાઉન્ડમાં જોઈએ!",
        resultPoor: "વધુ અભ્યાસની જરૂર છે. આગલો રાઉન્ડ તૈયાર છે.",
    },
    hi: {
        title: "धार्मिक क्विज़", langLabel: "भाषा चुनें:", startMessage: "क्विज़ शुरू करने के लिए तैयार हैं?",
        startButton: "क्विज़ शुरू करें", progress: (current) => `प्रश्न ${current}/${ROUND_SIZE}`,
        roundInfo: (round) => `राउंड: ${round}`, nextButton: "अगला प्रश्न",
        roundScore: (score) => `राउंड स्कोर: ${score}/${ROUND_SIZE}`, nextRoundButton: "अगला राउंड शुरू करें",
        resultGood: "बहुत अच्छा प्रदर्शन! आप ज्ञानी हैं।",
        resultAverage: "अच्छा प्रदर्शन। चलिए अगले राउंड में देखते हैं!",
        resultPoor: "अधिक अध्ययन की आवश्यकता है। अगला राउंड तैयार है।",
    },
    en: {
        title: "Religious Quiz", langLabel: "Select Language:", startMessage: "Ready to start the quiz?",
        startButton: "Start Quiz", progress: (current) => `Question ${current}/${ROUND_SIZE}`,
        roundInfo: (round) => `Round: ${round}`, nextButton: "Next Question",
        roundScore: (score) => `Round Score: ${score}/${ROUND_SIZE}`, nextRoundButton: "Start Next Round",
        resultGood: "Very good performance! You are knowledgeable.",
        resultAverage: "Good attempt. Let's see the next round!",
        resultPoor: "Needs more study. Next round is ready.",
    }
};

// --- ૩. હેલ્પર ફંક્શન્સ ---

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function updateUI() {
    const text = uiText[currentLang];
    document.title = text.title;
    document.getElementById('app-title').textContent = text.title;
    document.getElementById('lang-label').textContent = text.langLabel;
    document.getElementById('start-message').textContent = text.startMessage;
    document.getElementById('start-button').textContent = text.startButton;
    document.getElementById('next-button').textContent = text.nextButton;
    document.getElementById('next-round-button').textContent = text.nextRoundButton;

    if (currentRound > 0) {
        document.getElementById('round-info-text').textContent = text.roundInfo(currentRound);
        document.getElementById('progress-text').textContent = text.progress(currentQuestionIndex + 1);
    }
}

// --- ૪. રાઉન્ડ મેનેજમેન્ટ ---

function setupNewRound() {
    // 1. ઉપલબ્ધ પ્રશ્નોને ફરીથી ભરો જો બધા વપરાઈ ગયા હોય
    if (availableQuestions.length < ROUND_SIZE) {
        availableQuestions = Object.keys(quizData);
    }

    // 2. પ્રશ્નોને શફલ કરો
    shuffle(availableQuestions);

    // 3. રાઉન્ડ માટે 5 પ્રશ્નો પસંદ કરો (જેથી તે રિપીટ ન થાય)
    const roundQuestions = availableQuestions.slice(0, ROUND_SIZE);

    // 4. બાકીના પ્રશ્નોને અપડેટ કરો
    availableQuestions = availableQuestions.slice(ROUND_SIZE);

    currentRound++;
    currentQuestionIndex = 0;
    roundScore = 0;

    // આ રાઉન્ડમાં પૂછવા માટેના 5 પ્રશ્નોને ક્લાસ સ્કોપમાં સંગ્રહિત કરો
    window.currentRoundQuestions = roundQuestions; 

    // UI અપડેટ
    document.getElementById('start-screen').classList.add('hide');
    document.getElementById('result-section').classList.add('hide');
    document.getElementById('quiz-section').classList.remove('hide');

    loadQuestion(0);
    updateUI();
}

function loadQuestion(index) {
    const qKey = window.currentRoundQuestions[index];
    const qData = quizData[qKey][currentLang] || quizData[qKey]['gu']; // જો ભાષાંતર ન મળે તો ગુજરાતીનો ઉપયોગ કરો

    document.getElementById('question').textContent = qData.q;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    const options = [...qData.options];
    shuffle(options); // વિકલ્પોને પણ શફલ કરો

    options.forEach(optionText => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.textContent = optionText;
        optionEl.onclick = () => selectAnswer(optionEl, optionText, qData.answer);
        optionsContainer.appendChild(optionEl);
    });

    document.getElementById('next-button').classList.add('hide');
    document.getElementById('next-button').disabled = true;
    updateUI();
}

function selectAnswer(selectedEl, selectedAnswer, correctAnswer) {
    // બધા વિકલ્પોને અક્ષમ કરો
    Array.from(document.getElementById('options-container').children).forEach(el => {
        el.onclick = null;
        if (el.textContent === correctAnswer) {
            el.classList.add('correct');
        } else if (el === selectedEl && selectedAnswer !== correctAnswer) {
            el.classList.add('incorrect');
        }
    });

    if (selectedAnswer === correctAnswer) {
        roundScore++;
    }

    document.getElementById('next-button').classList.remove('hide');
    document.getElementById('next-button').disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < ROUND_SIZE) {
        loadQuestion(currentQuestionIndex);
    } else {
        showRoundResult();
    }
}

function showRoundResult() {
    const text = uiText[currentLang];
    const percentage = (roundScore / ROUND_SIZE) * 100;

    document.getElementById('quiz-section').classList.add('hide');
    document.getElementById('result-section').classList.remove('hide');

    document.getElementById('round-score').textContent = text.roundScore(roundScore);

    let message;
    if (percentage >= 80) {
        message = text.resultGood;
    } else if (percentage >= 50) {
        message = text.resultAverage;
    } else {
        message = text.resultPoor;
    }
    document.getElementById('result-message').textContent = message;
}

// --- ૫. ઇવેન્ટ લિસનર્સ અને સ્ટાર્ટઅપ ---

// UI ઇવેન્ટ લિસનર્સ
document.getElementById('start-button').addEventListener('click', setupNewRound);
document.getElementById('next-button').addEventListener('click', nextQuestion);
document.getElementById('next-round-button').addEventListener('click', setupNewRound);

// ભાષા બદલવાનું ફંક્શન
window.loadLanguage = function(lang) {
    currentLang = lang;
    updateUI();
    // જો ક્વિઝ ચાલુ હોય તો વર્તમાન પ્રશ્નને ફરીથી લોડ કરો
    if (document.getElementById('quiz-section').classList.contains('hide') === false) {
        loadQuestion(currentQuestionIndex);
    }
};

// પ્રથમ વખત લોડ કરો
loadLanguage(currentLang);