// app.js — European Portuguese quiz (static, copy/paste)
// Non-repeating until cycle is complete; 60 items total

(() => {
    // Data: an array of objects {portuguese, correct, wrong: [..]}
    const quizBank = [
        // --- Core greetings & basics ---
        { p: "Bom dia", c: "Good morning", w: ["Good night", "Please", "Excuse me"] },
        { p: "Boa tarde", c: "Good afternoon", w: ["Good morning", "Goodbye", "You're welcome"] },
        { p: "Boa noite", c: "Good evening / Good night", w: ["Good afternoon", "See you later", "Nice to meet you"] },
        { p: "Olá", c: "Hello", w: ["Goodbye", "Please", "Sorry"] },
        { p: "Adeus", c: "Goodbye", w: ["Hello", "Please", "Thank you"] },
        { p: "Até logo", c: "See you later", w: ["Good morning", "Hello", "How are you?"] },
        { p: "Por favor", c: "Please", w: ["Thank you", "Sorry", "Hello"] },
        { p: "Obrigado / Obrigada", c: "Thank you", w: ["Excuse me", "Goodbye", "How are you?"] },
        { p: "De nada", c: "You're welcome", w: ["Please", "Sorry", "Goodbye"] },
        { p: "Desculpe", c: "Sorry / Excuse me", w: ["You're welcome", "Good night", "I don't understand"] },

        { p: "Sim", c: "Yes", w: ["No", "Maybe", "Please"] },
        { p: "Não", c: "No", w: ["Yes", "Sometimes", "Always"] },
        { p: "Talvez", c: "Maybe", w: ["Never", "Always", "Immediately"] },
        { p: "Tudo bem?", c: "Is everything okay?", w: ["What time is it?", "How much is it?", "Where is it?"] },
        { p: "Estou bem", c: "I am fine", w: ["I am tired", "I am sick", "I am busy"] },
        { p: "Prazer em conhecê-lo", c: "Nice to meet you", w: ["See you soon", "I am sorry", "Goodbye"] },
        { p: "Como está?", c: "How are you?", w: ["What's this?", "Where are you?", "How much?"] },
        { p: "Como se chama?", c: "What is your name?", w: ["Where are you from?", "How old are you?", "Do you speak?"] },
        { p: "O meu nome é...", c: "My name is...", w: ["I am from...", "I am ... years old", "I speak..."] },
        { p: "De onde é?", c: "Where are you from?", w: ["Where are you going?", "Where is it?", "How are you?"] },

        // --- Understanding / communication ---
        { p: "Não percebo", c: "I don't understand", w: ["I like it", "I live here", "I need help"] },
        { p: "Eu não falo português", c: "I don't speak Portuguese", w: ["I speak Portuguese", "Do you speak Portuguese?", "Speak slowly"] },
        { p: "Fala inglês?", c: "Do you speak English?", w: ["Do you live here?", "Are you okay?", "Can I pay by card?"] },
        { p: "Pode repetir?", c: "Can you repeat?", w: ["Can you write?", "Can you stop?", "Can you come?"] },
        { p: "Fale mais devagar, por favor", c: "Speak more slowly, please", w: ["Speak louder please", "Repeat louder", "I understand"] },
        { p: "Pode ajudar-me?", c: "Can you help me?", w: ["Can you leave me alone?", "Do you know him?", "Can you pay?"] },
        { p: "Ajuda", c: "Help", w: ["Stop", "Go", "Wait"] },
        { p: "O que significa?", c: "What does it mean?", w: ["Where is it?", "How much is it?", "What time is it?"] },
        { p: "Como se diz...?", c: "How do you say...?", w: ["Where is...?", "When is...?", "Who is...?"] },
        { p: "Escreva, por favor", c: "Write it down, please", w: ["Read it, please", "Close it, please", "Open it, please"] },

        // --- Travel & directions ---
        { p: "Estou perdido", c: "I am lost", w: ["I am ready", "I am late", "I am hungry"] },
        { p: "Onde está...?", c: "Where is...?", w: ["How is...?", "What is...?", "When is...?"] },
        { p: "Onde fica a casa de banho?", c: "Where is the bathroom?", w: ["Where are you from?", "How much does it cost?", "Can you help me?"] },
        { p: "À esquerda", c: "To the left", w: ["To the right", "Straight ahead", "Behind"] },
        { p: "À direita", c: "To the right", w: ["To the left", "In front", "Upstairs"] },
        { p: "Em frente", c: "Straight ahead / In front", w: ["Behind", "Downstairs", "Left"] },
        { p: "Perto", c: "Near", w: ["Far", "Expensive", "Closed"] },
        { p: "Longe", c: "Far", w: ["Near", "Open", "Cheap"] },
        { p: "Estação", c: "Station", w: ["Airport", "Port", "Market"] },
        { p: "Aeroporto", c: "Airport", w: ["Station", "Bus stop", "Harbor"] },

        // --- Money / shopping ---
        { p: "Quanto custa?", c: "How much does it cost?", w: ["What time is it?", "Where is it?", "Do you speak English?"] },
        { p: "Caro", c: "Expensive", w: ["Cheap", "Near", "Closed"] },
        { p: "Barato", c: "Cheap", w: ["Expensive", "Far", "Open"] },
        { p: "Dinheiro", c: "Money / Cash", w: ["Card", "Ticket", "Receipt"] },
        { p: "Cartão", c: "Card", w: ["Cash", "Ticket", "Phone"] },
        { p: "A conta, por favor", c: "The bill, please", w: ["The menu, please", "More food, please", "Reservation please"] },
        { p: "Troco", c: "Change (money)", w: ["Receipt", "Ticket", "Key"] },
        { p: "Recibo", c: "Receipt", w: ["Passport", "Change", "Ticket"] },
        { p: "Supermercado", c: "Supermarket", w: ["Restaurant", "Pharmacy", "Bank"] },
        { p: "Aberto", c: "Open", w: ["Closed", "Full", "Busy"] },

        // --- Food & drink ---
        { p: "Bom apetite", c: "Enjoy your meal", w: ["Good morning", "Bless you", "Have a safe trip"] },
        { p: "Tenho fome", c: "I am hungry", w: ["I am thirsty", "I am cold", "I am hot"] },
        { p: "Tenho sede", c: "I am thirsty", w: ["I am hungry", "I am full", "I am sleepy"] },
        { p: "Água", c: "Water", w: ["Wine", "Bread", "Coffee"] },
        { p: "Café", c: "Coffee", w: ["Tea", "Milk", "Sugar"] },
        { p: "Chá", c: "Tea", w: ["Coffee", "Water", "Juice"] },
        { p: "Pão", c: "Bread", w: ["Cheese", "Fish", "Rice"] },
        { p: "Queijo", c: "Cheese", w: ["Bread", "Butter", "Salt"] },
        { p: "Peixe", c: "Fish", w: ["Meat", "Rice", "Soup"] },
        { p: "Carne", c: "Meat", w: ["Fish", "Soup", "Salad"] },

        // --- Time / scheduling ---
        { p: "Hoje", c: "Today", w: ["Tomorrow", "Yesterday", "Later"] },
        { p: "Amanhã", c: "Tomorrow", w: ["Today", "Yesterday", "Now"] },
        { p: "Ontem", c: "Yesterday", w: ["Tomorrow", "Today", "Soon"] },
        { p: "Agora", c: "Now", w: ["Later", "Soon", "Yesterday"] },
        { p: "Mais tarde", c: "Later", w: ["Now", "Yesterday", "Always"] },
        { p: "Agora mesmo", c: "Right now", w: ["Tomorrow", "Later", "Yesterday"] },
        { p: "De manhã", c: "In the morning", w: ["In the afternoon", "At night", "Soon"] },
        { p: "À tarde", c: "In the afternoon", w: ["In the morning", "At night", "Yesterday"] },
        { p: "À noite", c: "At night", w: ["In the morning", "In the afternoon", "Now"] },
        { p: "Que horas são?", c: "What time is it?", w: ["How much is it?", "Where is it?", "What is your name?"] },

        // --- Emergencies / health ---
        { p: "Preciso de um médico", c: "I need a doctor", w: ["I need a dentist", "I need a taxi", "I need water"] },
        { p: "Hospital", c: "Hospital", w: ["Pharmacy", "Market", "Bank"] },
        { p: "Farmácia", c: "Pharmacy", w: ["Hospital", "Market", "Bank"] },
        { p: "Polícia", c: "Police", w: ["Ambulance", "Firefighter", "Doctor"] },
        { p: "Socorro!", c: "Help! (emergency)", w: ["Goodbye!", "Please!", "Maybe!"] },
        { p: "Estou doente", c: "I am sick", w: ["I am fine", "I am late", "I am hungry"] },
        { p: "Dói aqui", c: "It hurts here", w: ["I am hungry", "I am lost", "It is expensive"] },
        { p: "Tenho febre", c: "I have a fever", w: ["I have time", "I have money", "I have coffee"] },
        { p: "Chame uma ambulância", c: "Call an ambulance", w: ["Call a taxi", "Call my friend", "Call the waiter"] },
        { p: "Cuidado", c: "Careful / Watch out", w: ["Congratulations", "Thank you", "Excuse me"] },

        // --- Hotel / essentials ---
        { p: "Quarto", c: "Room / Bedroom", w: ["Kitchen", "Bathroom", "Living room"] },
        { p: "Chave", c: "Key", w: ["Phone", "Door", "Ticket"] },
        { p: "Casa de banho", c: "Bathroom", w: ["Bedroom", "Kitchen", "Reception"] },
        { p: "Entrada", c: "Entrance", w: ["Exit", "Ticket", "Bathroom"] },
        { p: "Saída", c: "Exit", w: ["Entrance", "Entry", "Ticket"] },
        { p: "Reserva", c: "Reservation", w: ["Receipt", "Refund", "Change"] },
        { p: "Quero reservar", c: "I want to reserve", w: ["I want to cancel", "I want to buy", "I want to rent"] },
        { p: "Quero cancelar", c: "I want to cancel", w: ["I want to reserve", "I want to pay", "I want to leave"] },
        { p: "Tem Wi-Fi?", c: "Do you have Wi-Fi?", w: ["Do you have cash?", "Do you have time?", "Do you have a car?"] },
        { p: "Preciso de uma toalha", c: "I need a towel", w: ["I need a map", "I need a ticket", "I need a key"] },

        // --- Random useful phrases to reach 100 ---
        { p: "Onde é o caixa?", c: "Where is the checkout?", w: ["Where is the entrance?", "Where is the bathroom?", "Where is the manager?"] },
        { p: "Pode pagar com cartão?", c: "Can I pay by card?", w: ["Can I pay tomorrow?", "Can you pay me?", "Can I pay in coins?"] },
        { p: "Preciso de um táxi", c: "I need a taxi", w: ["I need a doctor", "I need water", "I need help"] },
        { p: "Onde fica o hotel?", c: "Where is the hotel?", w: ["Where is the airport?", "Where is the station?", "Where is the pharmacy?"] },
        { p: "Estou atrasado", c: "I am late", w: ["I am hungry", "I am lost", "I am fine"] },
        { p: "Estou com frio", c: "I am cold", w: ["I am hot", "I am thirsty", "I am tired"] },
        { p: "Estou com calor", c: "I am hot", w: ["I am cold", "I am hungry", "I am lost"] },
        { p: "Gosto disto", c: "I like this", w: ["I don't understand", "I need help", "I am late"] },
        { p: "Não gosto", c: "I don't like it", w: ["I like it", "I need it", "I bought it"] },
        { p: "Onde posso comer?", c: "Where can I eat?", w: ["Where can I sleep?", "Where can I buy?", "Where can I work?"] },

        { p: "Estou com pressa", c: "I am in a hurry", w: ["I am lost", "I am sick", "I am hungry"] },
        { p: "Não tenho tempo", c: "I don't have time", w: ["I have time", "I have money", "I have a ticket"] },
        { p: "Tenho tempo", c: "I have time", w: ["I am late", "I am sick", "I don't have time"] },
        { p: "Pode tirar uma foto?", c: "Can you take a photo?", w: ["Can you pay?", "Can you drive?", "Can you stop?"] },
        { p: "Onde fica o centro?", c: "Where is the center (downtown)?", w: ["Where is the bathroom?", "Where is the airport?", "Where is the beach?"] },
        { p: "Praia", c: "Beach", w: ["Mountain", "River", "Forest"] },
        { p: "Montanha", c: "Mountain", w: ["Beach", "City", "Market"] },
        { p: "Cidade", c: "City", w: ["Village", "Beach", "Room"] },
        { p: "Mapa", c: "Map", w: ["Key", "Ticket", "Phone"] },
        { p: "Telefone", c: "Phone", w: ["Map", "Ticket", "Hotel"] }
    ];

    // UI references
    const promptEl = document.getElementById('prompt');
    const choiceEls = Array.from(document.querySelectorAll('.choice'));
    const checkBtn = document.getElementById('checkBtn');
    const nextBtn = document.getElementById('nextBtn');
    const restartBtn = document.getElementById('restartBtn');
    const speakBtn = document.getElementById('speakBtn');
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
    // --- Text-to-speech (Portuguese) ---
    function pickPortugueseVoice() {
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;

        // Prefer European Portuguese (pt-PT) if present
        let v = voices.find(x => (x.lang || "").toLowerCase() === "pt-pt");
        if (v) return v;

        // Otherwise any Portuguese voice
        v = voices.find(x => (x.lang || "").toLowerCase().startsWith("pt"));
        if (v) return v;

        return null;
    }

    function speakPortuguese(text) {
        if (!("speechSynthesis" in window)) {
            showFeedback("Text-to-speech is not supported in this browser.", "error");
            return;
        }

        // Stop anything already speaking
        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.95;   // slightly slower for learners
        utter.pitch = 1.0;
        utter.volume = 1.0;

        const voice = pickPortugueseVoice();
        if (voice) utter.voice = voice;

        utter.onend = () => { /* nothing */ };
        utter.onerror = () => showFeedback("Unable to speak this phrase on this device.", "error");

        window.speechSynthesis.speak(utter);
    }

    // Some browsers load voices asynchronously
    if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => {
            // no-op; this makes voices available earlier on some browsers
            pickPortugueseVoice();
        };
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
    // Speak button
    speakBtn.addEventListener("click", () => {
        if (currentIndex === null) return;
        const ptText = quizBank[currentIndex].p;
        speakPortuguese(ptText);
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
