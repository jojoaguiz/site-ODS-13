// Quiz
console.log('JV/script.js carregado');

document.addEventListener('DOMContentLoaded', function() {
    const quizOptions = document.getElementById('quiz-options');
    const questionText = document.getElementById('question-text');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const quizResult = document.getElementById('quiz-result');
    const scoreElement = document.getElementById('score');
    const totalElement = document.getElementById('total');

    let currentQuestion = 0;
    // armazenar respostas do usuário (true/false)
    let userAnswers = [];
    const questions = [
        {
            question: "Qual é o principal gás responsável pelo efeito estufa?",
            options: [
                { text: "Metano (CH4)", correct: false },
                { text: "Óxido Nitroso (N2O)", correct: false },
                { text: "Dióxido de Carbono (CO2)", correct: true },
                { text: "Clorofluorcarbonetos (CFCs)", correct: false }
            ]
        },
        {
            question: "Qual setor é o maior emissor de gases de efeito estufa no Brasil?",
            options: [
                { text: "Energia", correct: false },
                { text: "Indústria", correct: false },
                { text: "Agropecuária", correct: true },
                { text: "Transporte", correct: false }
            ]
        },
        {
            question: "Qual é a meta do Acordo de Paris para o aumento da temperatura global?",
            options: [
                { text: "Manter abaixo de 1,5°C", correct: false },
                { text: "Manter abaixo de 2°C, com esforços para 1,5°C", correct: true },
                { text: "Manter abaixo de 3°C", correct: false },
                { text: "Não há meta específica", correct: false }
            ]
        },
        {
            question: "Qual destas é uma fonte de energia renovável?",
            options: [
                { text: "Carvão mineral", correct: false },
                { text: "Gás natural", correct: false },
                { text: "Energia solar", correct: true },
                { text: "Petróleo", correct: false }
            ]
        },
        {
            question: "O que significa a sigla ODS?",
            options: [
                { text: "Organização para Desenvolvimento Social", correct: false },
                { text: "Objetivo de Desenvolvimento Sustentável", correct: true },
                { text: "Organização de Defesa Ambiental", correct: false },
                { text: "Objetivo de Descarbonização Social", correct: false }
            ]
        }
    ];
    
    function loadQuestion() {
        const question = questions[currentQuestion];
        questionText.textContent = `Pergunta ${currentQuestion + 1}: ${question.question}`;

        quizOptions.innerHTML = '';

        question.options.forEach((option, idx) => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('quiz-option');
            optionElement.textContent = option.text;
            optionElement.dataset.correct = option.correct;
            optionElement.dataset.index = idx;
            optionElement.addEventListener('click', selectOption);
            quizOptions.appendChild(optionElement);
        });

        // marcar seleção anterior se existir
        if (typeof userAnswers[currentQuestion] !== 'undefined') {
            const options = document.querySelectorAll('.quiz-option');
            options.forEach(opt => {
                if (opt.dataset.correct === (userAnswers[currentQuestion] + '')) {
                    opt.classList.add('selected');
                }
            });
        }

        prevBtn.disabled = currentQuestion === 0;
        nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima';
    }
    
    function selectOption(e) {
        const selectedOption = e.target;
        const isCorrect = selectedOption.dataset.correct === 'true';

        // Remove seleção anterior
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.classList.remove('selected');
        });

        // Marca a opção selecionada
        selectedOption.classList.add('selected');

        // Armazena a resposta para a pergunta atual (true/false)
        userAnswers[currentQuestion] = isCorrect;
    }
    
    function showResult() {
        // esconder todas as divs filhas que não sejam .quiz-result
        document.querySelectorAll('.quiz-container > div:not(.quiz-result)').forEach(el => el.style.display = 'none');
        quizResult.style.display = 'block';
        // calcular pontuação a partir das respostas armazenadas
        const score = userAnswers.reduce((acc, val) => acc + (val ? 1 : 0), 0);
        scoreElement.textContent = score;
        totalElement.textContent = questions.length;
    }
    
    nextBtn.addEventListener('click', function() {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            showResult();
        }
    });
    
    prevBtn.addEventListener('click', function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            loadQuestion();
        }
    });
    
    restartBtn.addEventListener('click', function() {
        currentQuestion = 0;
        userAnswers = [];
        document.querySelectorAll('.quiz-container > div:not(.quiz-result)').forEach(el => el.style.display = 'block');
        quizResult.style.display = 'none';
        loadQuestion();
    });
    
    // Simulador
    const calculateBtn = document.getElementById('calculate-btn');
    const simulatorResult = document.getElementById('simulator-result');
    if (calculateBtn && simulatorResult) {
        calculateBtn.addEventListener('click', function() {
            const energy = parseFloat(document.getElementById('energy').value) || 0;
            const water = parseFloat(document.getElementById('water').value) || 0;
            const transport = parseFloat(document.getElementById('transport').value) || 0;
            const waste = parseFloat(document.getElementById('waste').value) || 0;

            // Fatores de emissão aproximados
            const energyFactor = 0.5; // kg CO2 por kWh
            const waterFactor = 0.3; // kg CO2 por m³
            const transportFactor = 0.2; // kg CO2 por km
            const wasteFactor = 2.0; // kg CO2 por kg de resíduo

            const carbonFootprint = 
                (energy * energyFactor) + 
                (water * waterFactor) + 
                (transport * transportFactor) + 
                (waste * wasteFactor);

            document.getElementById('carbon-result').textContent = carbonFootprint.toFixed(2);
            simulatorResult.style.display = 'block';
        });
    }
    
    // Gráficos
    // Gráficos - proteger criação caso elementos não existam ou Chart não esteja carregado
    const worldCanvas = document.getElementById('worldChart');
    const brazilCanvas = document.getElementById('brazilChart');
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js não carregado — gráficos não serão exibidos.');
    } else if (worldCanvas && brazilCanvas) {
        const worldCtx = worldCanvas.getContext('2d');
        const brazilCtx = brazilCanvas.getContext('2d');

        // Dados fictícios para demonstração
        const years = ['2010', '2012', '2014', '2016', '2018', '2020', '2022'];
        const worldEmissions = [33.1, 34.5, 35.2, 35.8, 36.2, 35.1, 36.8];
        const brazilEmissions = [1.2, 1.3, 1.4, 1.5, 1.6, 1.5, 1.7];

        try {
            new Chart(worldCtx, {
                type: 'line',
                data: {
                    labels: years,
                    datasets: [{
                        label: 'Emissões Globais (bilhões de toneladas)',
                        data: worldEmissions,
                        borderColor: '#249f5d',
                        backgroundColor: 'rgba(36, 159, 93, 0.1)',
                        borderWidth: 2,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Emissões Globais de CO₂'
                        }
                    }
                }
            });

            new Chart(brazilCtx, {
                type: 'bar',
                data: {
                    labels: years,
                    datasets: [{
                        label: 'Emissões do Brasil (bilhões de toneladas)',
                        data: brazilEmissions,
                        backgroundColor: '#ff9f1c',
                        borderColor: '#e68a00',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Emissões de CO₂ no Brasil'
                        }
                    }
                }
            });
        } catch (err) {
            console.error('Erro ao criar gráficos:', err);
        }
    } else {
        console.warn('Canvas dos gráficos não encontrados — verifique IDs `worldChart` e `brazilChart`.');
    }
    
    // Inicializar quiz (somente se elementos existirem)
    if (quizOptions && questionText && prevBtn && nextBtn && restartBtn && quizResult && scoreElement && totalElement) {
        loadQuestion();
    } else {
        console.warn('Elementos do quiz não encontrados — inicialização do quiz ignorada.');
    }
});