document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // Mogući šaljivi odgovori
    const responses = [
        "Upotrebi svoj mozak.",
        "Možeš to i sam shvatiti.",
        "Otvori enciklopediju i saznaj."
    ];

    // Varijabla koja pamti indeks posljednjeg AI odgovora (za sprečavanje ponavljanja zaredom). 
    let lastResponseIndex = -1; 

    // Funkcija za dodavanje poruke u chat sučelje
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        
        if (sender === 'user') {
            messageDiv.classList.add('user-message');
            // Samo tekst, bez prefiksa "Ja: "
            messageDiv.innerHTML = `<p>${text}</p>`; 
        } else { // sender === 'system'
            messageDiv.classList.add('system-message');
            // Samo tekst, bez prefiksa "AI: "
            messageDiv.innerHTML = `<p>${text}</p>`; 
        }
        
        chatMessages.appendChild(messageDiv);
        // Skrolanje na dno
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Funkcija koja obrađuje slanje poruke
    function handleSendMessage() {
        const userText = userInput.value.trim();

        if (userText === '') {
            return; 
        }

        // 1. Prikaži korisnikovu poruku
        addMessage(userText, 'user');

        // 2. Logika za odabir nasumičnog, ali različitog odgovora
        let newResponseIndex;
        
        // Petlja koja osigurava da novi indeks nije jednak posljednjem
        do {
            // Generira nasumični indeks između 0 i dužine liste - 1
            newResponseIndex = Math.floor(Math.random() * responses.length);
        } while (newResponseIndex === lastResponseIndex);
        
        // Ažuriraj posljednji indeks
        lastResponseIndex = newResponseIndex; 
        
        const aiResponse = responses[newResponseIndex];

        // 3. Prikaži AI odgovor s kratkim kašnjenjem (simulacija razmišljanja)
        setTimeout(() => {
             addMessage(aiResponse, 'system');
        }, 500); 

        // 4. Očisti polje za unos
        userInput.value = '';
    }

    // Poveži gumb i tipku Enter s funkcijom slanja
    sendButton.addEventListener('click', handleSendMessage);
    
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
});