 // Array of "I Love You" in different languages
        const lovePhrases = [
            { language: "English", phrase: "I Love You" },
            { language: "Spanish", phrase: "Te Amo" },
            { language: "French", phrase: "Je t'aime" },
            { language: "Italian", phrase: "Ti amo" },
            { language: "German", phrase: "Ich liebe dich" },
            { language: "Portuguese", phrase: "Eu te amo" },
            { language: "Dutch", phrase: "Ik hou van jou" },
            { language: "Russian", phrase: "Я тебя люблю" },
            { language: "Japanese", phrase: "愛してる" },
            { language: "Chinese (Mandarin)", phrase: "我爱你" },
            { language: "Korean", phrase: "사랑해" },
            { language: "Arabic", phrase: "أحبك" },
            { language: "Hindi", phrase: "मैं तुमसे प्यार करता हूँ" },
            { language: "Turkish", phrase: "Seni seviyorum" },
            { language: "Greek", phrase: "Σ' αγαπώ" },
            { language: "Swedish", phrase: "Jag älskar dig" },
            { language: "Norwegian", phrase: "Jeg elsker deg" },
            { language: "Danish", phrase: "Jeg elsker dig" },
            { language: "Finnish", phrase: "Rakastan sinua" },
            { language: "Polish", phrase: "Kocham Cię" },
            { language: "Czech", phrase: "Miluji tě" },
            { language: "Hungarian", phrase: "Szeretlek" },
            { language: "Romanian", phrase: "Te iubesc" },
            { language: "Bulgarian", phrase: "Обичам те" },
            { language: "Ukrainian", phrase: "Я тебе кохаю" },
            { language: "Hebrew", phrase: "אני אוהב אותך" },
            { language: "Thai", phrase: "ฉันรักเธอ" },
            { language: "Vietnamese", phrase: "Tôi yêu bạn" },
            { language: "Indonesian", phrase: "Aku cinta kamu" },
            { language: "Malay", phrase: "Saya sayang awak" },
            { language: "Filipino", phrase: "Mahal kita" },
            { language: "Swahili", phrase: "Nakupenda" },
            { language: "Zulu", phrase: "Ngiyakuthanda" },
            { language: "Hawaiian", phrase: "Aloha wau iā 'oe" },
            { language: "Irish", phrase: "Is breá liom tú" },
            { language: "Welsh", phrase: "Rwy'n dy garu di" },
            { language: "Scottish Gaelic", phrase: "Tha gaol agam ort" },
            { language: "Icelandic", phrase: "Ég elska þig" },
            { language: "Latvian", phrase: "Es tevi mīlu" },
            { language: "Lithuanian", phrase: "Aš tave myliu" },
            { language: "Estonian", phrase: "Ma armastan sind" },
            { language: "Maltese", phrase: "Inħobbok" },
            { language: "Slovak", phrase: "Ľúbim ťa" },
            { language: "Slovenian", phrase: "Ljubim te" },
            { language: "Croatian", phrase: "Volim te" },
            { language: "Serbian", phrase: "Волим те" },
            { language: "Bosnian", phrase: "Volim te" },
            { language: "Albanian", phrase: "Të dua" },
            { language: "Macedonian", phrase: "Те сакам" },
            { language: "Armenian", phrase: "Ես սիրում եմ քեզ" }
        ];

        // DOM elements
        const lovePhraseElement = document.getElementById('lovePhrase');
        const languageNameElement = document.getElementById('languageName');
        const changeLanguageButton = document.getElementById('changeLanguage');
        const counterElement = document.getElementById('counter');
        const totalElement = document.getElementById('total');

        // Set total languages count
        totalElement.textContent = lovePhrases.length;

        // Track displayed languages
        let displayedLanguages = [0]; // Start with English (index 0)
        let currentIndex = 0;

        // Function to get a random language that hasn't been displayed yet
        function getRandomLanguage() {
            if (displayedLanguages.length === lovePhrases.length) {
                // All languages have been displayed, reset
                displayedLanguages = [];
            }
            
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * lovePhrases.length);
            } while (displayedLanguages.includes(randomIndex));
            
            displayedLanguages.push(randomIndex);
            return randomIndex;
        }

        // Function to update the display
        function updateDisplay(index) {
            lovePhraseElement.textContent = lovePhrases[index].phrase;
            languageNameElement.textContent = lovePhrases[index].language;
            counterElement.textContent = displayedLanguages.length;
        }

        // Event listener for the button
        changeLanguageButton.addEventListener('click', function() {
            currentIndex = getRandomLanguage();
            updateDisplay(currentIndex);
            
            // Add animation effect
            lovePhraseElement.style.transform = 'scale(0.9)';
            setTimeout(() => {
                lovePhraseElement.style.transform = 'scale(1)';
            }, 150);
        });

        // Initialize with English
        updateDisplay(0);