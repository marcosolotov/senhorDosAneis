// Respostas corretas do quiz
const correctAnswers = {
    1: 'b', // Elessar
    2: 'c', // Mellon (em Sindarin: "amigo")
    3: 'c'  // Celebrimbor
};

// Explicações das respostas
const explanations = {
    1: {
        correct: 'Correto! Elessar é o nome verdadeiro de Aragorn, que significa "Pedra dos Elfos" em Sindarin.',
        incorrect: 'Incorreto. Strider é um apelido que ele recebeu, não seu verdadeiro nome.'
    },
    2: {
        correct: 'Correto! A senha para entrar em Moria é "Mellon" (amigo em Sindarin). As palavras completas são "Speak, friend, and enter" e a resposta em Sindarin é "Mellon".',
        incorrect: 'Incorreto. A senha é "Mellon" que significa "amigo" em Sindarin.'
    },
    3: {
        correct: 'Correto! Celebrimbor, o grande ferreiro élfico, forjou o Mithril muito tempo antes, e essa foi a armadura de Durín. Frodo herda a corselete de Mithril.',
        incorrect: 'Incorreto. Celebrimbor foi o ferreiro élfico que criou o Mithril muito tempo atrás.'
    }
};

let currentQuestion = 1;
let score = 0;
let answers = {};

// Inicializar o quiz
function initQuiz() {
    currentQuestion = 1;
    score = 0;
    answers = {};
    updateQuizDisplay();
}

// Atualizar a visualização do quiz
function updateQuizDisplay() {
    // Esconder todas as questões
    document.querySelectorAll('.question-card').forEach(card => {
        card.classList.remove('active', 'exit-left');
    });

    // Mostrar questão atual
    const currentCard = document.getElementById(`question-${currentQuestion}`);
    if (currentCard) {
        currentCard.classList.add('active');
    }

    // Atualizar barra de progresso
    const progress = (currentQuestion / 3) * 100;
    document.getElementById('progress').style.width = progress + '%';

    // Atualizar botões
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (currentQuestion === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'inline-block';
    }

    if (currentQuestion === 3) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// Verificar resposta
function checkAnswer(questionNum, selectedAnswer) {
    answers[questionNum] = selectedAnswer;

    // Desabilitar todos os botões após responder
    const buttons = document.querySelectorAll(`#question-${questionNum} .option-btn`);
    buttons.forEach(btn => {
        btn.disabled = true;
    });

    // Mostrar se está correto ou não
    buttons.forEach(btn => {
        const answer = btn.getAttribute('onclick').match(/'([a-d])'/)[1];
        
        if (answer === correctAnswers[questionNum]) {
            btn.classList.add('correct');
        } else if (answer === selectedAnswer) {
            btn.classList.add('incorrect');
        }
    });

    // Adicionar ponto se correto
    if (selectedAnswer === correctAnswers[questionNum]) {
        score++;
    }

    // Mostrar próximos botões após um pequeno delay
    setTimeout(() => {
        if (currentQuestion === 3) {
            document.getElementById('submit-btn').style.display = 'inline-block';
        } else {
            document.getElementById('next-btn').style.display = 'inline-block';
        }
    }, 500);
}

// Ir para próxima questão
function nextQuestion() {
    if (currentQuestion < 3 && answers[currentQuestion] !== undefined) {
        // Animação de saída
        const currentCard = document.getElementById(`question-${currentQuestion}`);
        currentCard.classList.add('exit-left');

        currentQuestion++;
        setTimeout(() => {
            updateQuizDisplay();
        }, 300);
    }
}

// Ir para questão anterior
function previousQuestion() {
    if (currentQuestion > 1) {
        // Limpar resposta se voltar
        delete answers[currentQuestion];
        
        // Remover classes de resposta
        const buttons = document.querySelectorAll(`#question-${currentQuestion} .option-btn`);
        buttons.forEach(btn => {
            btn.classList.remove('correct', 'incorrect');
            btn.disabled = false;
        });

        currentQuestion--;
        updateQuizDisplay();
    }
}

// Enviar quiz
function submitQuiz() {
    if (answers[3] === undefined) {
        alert('Por favor, responda a última questão!');
        return;
    }

    // Esconder seção do quiz
    document.getElementById('quiz-section').style.display = 'none';
    document.getElementById('result-section').style.display = 'block';

    // Mostrar resultado
    const resultTitle = document.getElementById('result-title');
    const resultMessage = document.getElementById('result-message');

    if (score === 3) {
        resultTitle.textContent = '🎉 Parabéns! 🎉';
        resultMessage.innerHTML = `<p>Você é um verdadeiro mestre do Senhor dos Anéis! Acertou todas as <strong>3 questões</strong>!</p>
                                    <p>Sua sabedoria sobre a Terra-Média é impressionante...</p>`;
    } else if (score === 2) {
        resultTitle.textContent = '✨ Excelente! ✨';
        resultMessage.innerHTML = `<p>Você acertou <strong>2 de 3 questões</strong>! Você conhece bem a Terra-Média!</p>
                                   <p>Um conhecimento notável sobre a jornada de Frodo...</p>`;
    } else if (score === 1) {
        resultTitle.textContent = '⭐ Bom trabalho! ⭐';
        resultMessage.innerHTML = `<p>Você acertou <strong>1 de 3 questões</strong>. Talvez seja hora de revisitar os livros!</p>
                                   <p>Mas sua jornada com alguém especial pode começar agora...</p>`;
    } else {
        resultTitle.textContent = '🌟 Nova Chance 🌟';
        resultMessage.innerHTML = `<p>Nenhuma questão correta dessa vez, mas está tudo bem!</p>
                                   <p>A verdadeira magia está em compartilhar essa jornada especial...</p>`;
    }

    // Scroll para o resultado
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}

// Responder ao pedido de namoro
function respondYes() {
    const responseDiv = document.getElementById('response-message');
    const responseText = document.getElementById('response-text');

    responseText.innerHTML = `
        <p>🎉 Eu sabia! 💍</p>
        <p style="margin-top: 15px;">Assim como Frodo carregou o Anel Único através de toda a Terra-Média,</p>
        <p>Eu quero estar com você nesta jornada chamada vida.</p>
        <p style="margin-top: 15px;">💜 Te amo! Você é meu tesouro mais precioso. 💜</p>
    `;

    responseDiv.style.display = 'block';
    responseDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Confete/animação especial
    createConfetti();
}

function respondNo() {
    const responseDiv = document.getElementById('response-message');
    const responseText = document.getElementById('response-text');

    responseText.innerHTML = `
        <p>Tudo bem... 😊</p>
        <p style="margin-top: 15px;">Como Gandalf disse: "Nem mesmo o muito sábio pode ver tudo."</p>
        <p>A jornada continua, e talvez nossos caminhos se cruzem de novo...</p>
        <p style="margin-top: 15px;">Mas saiba que você será sempre especial para mim. 💜</p>
    `;

    responseDiv.style.display = 'block';
    responseDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Função para criar confete
function createConfetti() {
    const colors = ['#d9b3ff', '#a86fd5', '#c9a3ff', '#b88dd6', '#663399'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '10000';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 0.5;
        const xMove = (Math.random() - 0.5) * 200;
        const yMove = window.innerHeight + 20;
        
        confetti.animate([
            {
                transform: 'translateY(0) translateX(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translateY(${yMove}px) translateX(${xMove}px) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => confetti.remove(), (duration + delay) * 1000);
    }
}

// Reiniciar o quiz
function restartQuiz() {
    document.getElementById('result-section').style.display = 'none';
    document.getElementById('quiz-section').style.display = 'block';
    
    // Limpar respostas anteriores
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
        btn.disabled = false;
    });
    
    // Reinicializar
    initQuiz();
}

// Inicializar quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
});
