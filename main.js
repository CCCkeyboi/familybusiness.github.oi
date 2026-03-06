import { questions, results } from './data.js';

let currentQuestionIndex = 0;
let totalScore = 0;
let isAnimating = false;

const views = {
    start: document.getElementById('view-start'),
    question: document.getElementById('view-question'),
    result: document.getElementById('view-result')
};

const elements = {
    btnStart: document.getElementById('btn-start'),
    btnRestart: document.getElementById('btn-restart'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    progressText: document.getElementById('progress-text'),
    progressBar: document.getElementById('progress-bar'),
    resultTitle: document.getElementById('result-title'),
    resultScore: document.getElementById('result-score'),
    resultDesc: document.getElementById('result-desc')
};

function switchView(fromView, toView, callback) {
    if (isAnimating) return;
    isAnimating = true;

    fromView.classList.remove('fade-in');
    fromView.classList.add('fade-out');

    setTimeout(() => {
        fromView.classList.add('hidden');
        fromView.classList.remove('flex');
        
        toView.classList.remove('hidden');
        toView.classList.add('flex');
        toView.classList.remove('fade-out');
        toView.classList.add('fade-in');

        if (callback) callback();

        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }, 300);
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    elements.progressText.textContent = `第 ${currentQuestionIndex + 1} 题 / 共 ${questions.length} 题`;
    elements.progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
    elements.questionText.textContent = q.story;

    elements.optionsContainer.innerHTML = '';
    
    q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        
        btn.addEventListener('click', () => handleOptionClick(opt.score, btn));
        elements.optionsContainer.appendChild(btn);
    });
}

function handleOptionClick(score, btn) {
    if (isAnimating) return;
    
    const allBtns = elements.optionsContainer.querySelectorAll('button');
    allBtns.forEach(b => b.disabled = true);
    
    btn.style.background = 'rgba(255, 255, 255, 0.9)';
    btn.style.transform = 'scale(0.98)';
    
    totalScore += score;

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            elements.optionsContainer.classList.add('fade-out');
            elements.questionText.classList.add('fade-out');
            
            setTimeout(() => {
                renderQuestion();
                elements.optionsContainer.classList.remove('fade-out');
                elements.questionText.classList.remove('fade-out');
                elements.optionsContainer.classList.add('fade-in');
                elements.questionText.classList.add('fade-in');
            }, 300);
        } else {
            showResult();
        }
    }, 400);
}

function showResult() {
    let finalResult = results[results.length - 1];
    for (let i = 0; i < results.length; i++) {
        if (totalScore >= results[i].min) {
            finalResult = results[i];
            break;
        }
    }

    elements.resultTitle.textContent = finalResult.title;
    elements.resultScore.textContent = `${totalScore} 分`;
    elements.resultDesc.textContent = finalResult.desc;

    switchView(views.question, views.result);
}

function init() {
    lucide.createIcons();
    
    elements.btnStart.addEventListener('click', () => {
        currentQuestionIndex = 0;
        totalScore = 0;
        renderQuestion();
        switchView(views.start, views.question);
    });

    elements.btnRestart.addEventListener('click', () => {
        currentQuestionIndex = 0;
        totalScore = 0;
        switchView(views.result, views.start);
    });
}

document.addEventListener('DOMContentLoaded', init);
