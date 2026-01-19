// app.js — European Portuguese quiz (static, copy/paste)
// Non-repeating until cycle is complete; 60 items total

(() => {
    // Data: an array of objects {portuguese, correct, wrong: [..]}
    const quizBank = [
        // Original 10
        { p: "Bom dia", c: "Good morning", w: ["Good night", "Please", "Excuse me"] },
        { p: "Boa tarde", c: "Good afternoon", w: ["Good morning", "Goodbye", "You're welcome"] },
        { p: "Boa noite", c: "Good evening / Good night", w: ["Good afternoon", "See you later", "Nice to meet you"] },
        { p: "Por favor", c: "Please", w: ["Thank you", "Sorry", "Hello"] },
        { p: "Obrigado / Obrigada", c: "Thank you", w: ["Excuse me", "Goodbye", "How are you?"] },
        { p: "Desculpe", c: "Sorry / Excuse me", w: ["You're welcome", "Good night", "I don't understand"] },
        { p: "Não percebo", c: "I don't understand", w: ["I like it", "I live here", "I need help"] },
        { p: "Onde fica a casa de banho?", c: "Where is the bathroom?", w: ["Where are you from?", "How much does it cost?", "Can you help me?"] },
        { p: "Quanto custa?", c: "How much does it cost?", w: ["What time is it?", "Where is it?", "Do you speak English?"] },
        { p: "Fala inglês?", c: "Do you speak English?", w: ["Do you live here?", "Are you okay?", "Can I pay by card?"] },

        // Additional 50 (same as desktop app)
        { p: "Sim", c: "Yes", w: ["No", "Maybe", "Please"] },
        { p: "Não", c: "No", w: ["Yes", "Sometimes", "Always"] },
        { p: "Talvez", c: "Maybe", w: ["Never", "Always", "Immediately"] },
        { p: "Como está?", c: "How are you?", w: ["What's this?", "Where are you?", "How much?"] },
        { p: "Prazer em conhecê-lo", c: "Nice to meet you", w: ["See you soon", "I am sorry", "Goodbye"] },
        { p: "Até logo", c: "See you later", w: ["Good morning", "Hello", "How are you?"] },
        { p: "Adeus", c: "Goodbye", w: ["Hello", "Please", "Thank you"] },
        { p: "Bom apetite", c: "Enjoy your meal", w: ["Good morning", "Bless you", "Have a safe trip"] },
        { p: "Saúde", c: "Bless you / Cheers", w: ["Excuse me", "I agree", "You're welcome"] },
        { p: "Onde está...?", c: "Where is...?", w: ["How is...?", "What is...?", "When is...?"] },

        { p: "Eu não falo português", c: "I don't speak Portuguese", w: ["I speak Portuguese", "Do you speak Portuguese?", "Speak slowly"] },
        { p: "Fale mais devagar, por favor", c: "Speak more slowly, please", w: ["Speak louder please", "Repeat louder", "I understand"] },
        { p: "Pode repetir?", c: "Can you repeat?", w: ["Can you write?", "Can you stop?", "Can you come?"] },
        { p: "Ajuda", c: "Help", w: ["Stop", "Go", "Wait"] },
        { p: "Estou perdido", c: "I am lost", w: ["I am ready", "I am late", "I am hungry"] },
        { p: "Chave", c: "Key", w: ["Phone", "Door", "Ticket"] },
        { p: "Telefone", c: "Phone", w: ["Map", "Ticket", "Hotel"] },
        { p: "Bilhete", c: "Ticket", w: ["Receipt", "Passport", "Change"] },
        { p: "Quero...", c: "I want...", w: ["I need...", "I have...", "I like..."] },
        { p: "Estou bem", c: "I am fine", w: ["I am tired", "I am sick", "I am busy"] },

        { p: "Estou cansado/cansada", c: "I am tired", w: ["I am happy", "I am young", "I am full"] },
        { p: "Estou com fome", c: "I am hungry", w: ["I am thirsty", "I am cold", "I am hot"] },
        { p: "Estou com sede", c: "I am thirsty", w: ["I am hungry", "I am full", "I am sleepy"] },
        { p: "Banho", c: "Shower / Bath", w: ["Breakfast", "Bathroom", "Bed"] },
        { p: "Quarto", c: "Room / Bedroom", w: ["Kitchen", "Bathroom", "Living room"] },
        { p: "Mesa", c: "Table", w: ["Chair", "Window", "Door"] },
        { p: "A conta, por favor", c: "The bill, please", w: ["The menu, please", "More food, please", "Reservation please"] },
        { p: "Cartão", c: "Card", w: ["Cash", "Ticket", "Phone"] },
        { p: "Dinheiro", c: "Money / Cash", w: ["Card", "Ticket", "Receipt"] },
        { p: "Prazer", c: "Pleasure / Nice to meet you", w: ["Sorry", "Thank you", "Good night"] },

        { p: "Onde posso comprar...?", c: "Where can I buy...?", w: ["Where can I sell...?", "Where is...?", "How much is...?"] },
        { p: "Entrada", c: "Entrance", w: ["Exit", "Ticket", "Bathroom"] },
        { p: "Saída", c: "Exit", w: ["Entrance", "Entry", "Ticket"] },
        { p: "Aberto", c: "Open", w: ["Closed", "Full", "Busy"] },
        { p: "Fechado", c: "Closed", w: ["Open", "Empty", "Free"] },
        { p: "Hoje", c: "Today", w: ["Tomorrow", "Yesterday", "Later"] },
        { p: "Amanhã", c: "Tomorrow", w: ["Today", "Yesterday", "Now"] },
        { p: "Ontem", c: "Yesterday", w: ["Tomorrow", "Today", "Soon"] },
        { p: "Agora", c: "Now", w: ["Later", "Soon", "Yesterday"] },
        { p: "Mais tarde", c: "Later", w: ["Now", "Yesterday", "Always"] },

        { p: "Preciso de um médico", c: "I need a doctor", w: ["I need a dentist", "I need a taxi", "I need water"] },
        { p: "Polícia", c: "Police", w: ["Ambulance", "Firefighter", "Doctor"] },
        { p: "Farmácia", c: "Pharmacy", w: ["Hospital", "Market", "Bank"] },
        { p: "Supermercado", c: "Supermarket", w: ["Restaurant", "Pharmacy", "Bank"] },
        { p: "Estação", c: "Station", w: ["Airport", "Port", "Market"] },
        { p: "Aeroporto", c: "Airport", w: ["Station", "Bus stop", "Harbor"] },
        { p: "Quero reservar", c: "I want to reserve", w: ["I want to cancel", "I want to buy", "I want to rent"] },
        { p: "Qual é o seu nome?", c: "What is your name?", w: ["Where are you from?", "How old are you?", "Do you speak?"] },
        { p: "O meu nome é...", c: "My name is...", w: ["I am from...", "I am ... years old", "I speak..."] },
        { p: "De onde é?", c: "Where are you from?", w: ["Where are you going?", "Where is it?", "How are you?"] },

        { p: "Sou dos Estados Unidos", c: "I am from the United States", w: ["I am from Canada", "I live here", "I am from Spain"] },
        { p: "Parabéns", c: "Congratulations", w: ["Happy birthday", "Best wishes", "Good luck"] },
        { p: "Feliz aniversário", c: "Happy birthday", w: ["Merry Christmas", "Happy New Year", "Good luck"] },
        { p: "Bom trabalho", c: "Good job", w: ["Good morning", "Have fun", "See you"] },
        { p: "Cuidado", c: "Careful / Watch out", w: ["Congratulations", "Thank you", "Excuse me"] },
        { p: "Onde é o caixa?", c: "Where is the checkout?", w: ["Where is the entrance?", "Where is the bathroom?", "Where is the manager?"] }
    ];

    // UI references
    const promptEl = document.getElementById('prompt');
    const choiceEls = Array.from(document.querySelectorAll('.choice'));
    const checkBtn = document.getElementById('checkBtn');
    const nextBtn = document.getElementById('nextBtn');
    const restartBtn = document.getElementById('restartBtn');
    const feedbackEl = document.getElementById('feedback');
    const scoreEl = document.getElementById('score');
    const progressEl = document.getElementById('progress');

    // State
    let remainingIndices = [];
    let currentIndex = null;         // index into quizBank of current question
    let selectedText = null;
    let questionsShown = 0;
    let questionsAnswered = 0;
    let correctAnswers = 0;
    const totalQuestions = quizBank.length;

    // Utilities
    const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

    function refillAndShuffle() {
        remainingIndices = [...Array(quizBank.length).keys()];
        shuffle(remainingIndices);
    }

    function setProgress() {
        progressEl.textContent = `Question ${questionsShown} of ${totalQuestions}`;
    }

    function setScore() {
        scoreEl.textContent = `Score: ${correctAnswers}/${questionsAnswered}`;
    }

    function clearSelection() {
        selectedText = null;
        choiceEls.forEach(btn => {
            btn.removeAttribute('aria-pressed');
            btn.classList.remove('selected');
        });
    }

    function showFeedback(text, kind) {
        feedbackEl.textContent = text;
        feedbackEl.classList.remove('success', 'error');
        if (kind === 'success') feedbackEl.classList.add('success');
        if (kind === 'error') feedbackEl.classList.add('error');
    }

    function loadNextQuestion() {
        if (remainingIndices.length === 0) refillAndShuffle();

        const idx = remainingIndices.pop();
        currentIndex = idx;
        questionsShown++;
        setProgress();

        const item = quizBank[idx];
        promptEl.textContent = item.p;

        // Build options: correct + up to 3 wrong, then shuffle
        let opts = [item.c, ...item.w.slice(0, 3)];
        while (opts.length < 4) opts.push('—');
        shuffle(opts);

        choiceEls.forEach((btn, i) => {
            btn.textContent = opts[i];
            btn.disabled = false;
            btn.setAttribute('aria-pressed', 'false');
        });

        clearSelection();
        showFeedback('', null);
        checkBtn.disabled = false;
        nextBtn.disabled = true;
        setScore();
    }

    // Choice click handler
    choiceEls.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            clearSelection();
            selectedText = btn.textContent;
            btn.setAttribute('aria-pressed', 'true');
            btn.classList.add('selected');
        });
    });

    // Check answer
    checkBtn.addEventListener('click', () => {
        if (currentIndex === null) return;
        if (!selectedText) {
            showFeedback('Please select an option.', 'error');
            return;
        }

        questionsAnswered++;
        const correct = quizBank[currentIndex].c;
        if (selectedText === correct) {
            correctAnswers++;
            showFeedback('✅ Correct!', 'success');
        } else {
            showFeedback(`❌ Not quite. Correct answer: ${correct}`, 'error');
        }

        // Disable choices until next
        choiceEls.forEach(b => b.disabled = true);
        checkBtn.disabled = true;
        nextBtn.disabled = false;
        setScore();
    });

    // Next
    nextBtn.addEventListener('click', () => {
        loadNextQuestion();
    });

    // Restart
    restartBtn.addEventListener('click', () => {
        questionsShown = 0;
        questionsAnswered = 0;
        correctAnswers = 0;
        refillAndShuffle();
        loadNextQuestion();
    });

    // Initialize
    refillAndShuffle();
    loadNextQuestion();

})();
