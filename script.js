// Virtual Pet Simulator JavaScript
        // Pet state object
        const pet = {
            hunger: 50,
            happiness: 50,
            energy: 50,
            isSleeping: false,
            interval: null
        };
        
        // DOM elements
        const petElement = document.getElementById('pet');
        const petSpeech = document.getElementById('pet-speech');
        const hungerBar = document.getElementById('hunger-bar');
        const hungerValue = document.getElementById('hunger-value');
        const happinessBar = document.getElementById('happiness-bar');
        const happinessValue = document.getElementById('happiness-value');
        const energyBar = document.getElementById('energy-bar');
        const energyValue = document.getElementById('energy-value');
        const messageElement = document.getElementById('message');
        const feedBtn = document.getElementById('feed-btn');
        const playBtn = document.getElementById('play-btn');
        const sleepBtn = document.getElementById('sleep-btn');
        const greetBtn = document.getElementById('greet-btn');
        
        // Pet facial elements
        const petEyes = document.querySelectorAll('.pet-eye');
        const petMouth = document.querySelector('.pet-mouth');
        
        // Update the UI based on pet state
        function updateUI() {
            // Update bars and values
            hungerBar.style.width = `${pet.hunger}%`;
            hungerValue.textContent = `${pet.hunger}%`;
            
            happinessBar.style.width = `${pet.happiness}%`;
            happinessValue.textContent = `${pet.happiness}%`;
            
            energyBar.style.width = `${pet.energy}%`;
            energyValue.textContent = `${pet.energy}%`;
            
            // Update pet appearance based on state
            if (pet.isSleeping) {
                petElement.classList.add('sleeping');
                petElement.classList.remove('happy', 'eating', 'greeting');
                resetFace();
                messageElement.textContent = "Your pet is sleeping... Zzz";
                sleepBtn.innerHTML = '<i>☀️</i> Wake Up';
            } else {
                petElement.classList.remove('sleeping');
                
                if (pet.hunger < 20) {
                    messageElement.textContent = "Your pet is very hungry!";
                    petElement.classList.remove('happy', 'eating', 'greeting');
                    makeSadFace();
                } else if (pet.happiness < 20) {
                    messageElement.textContent = "Your pet is sad. Play with it!";
                    petElement.classList.remove('happy', 'eating', 'greeting');
                    makeSadFace();
                } else if (pet.energy < 20) {
                    messageElement.textContent = "Your pet is tired. It needs sleep!";
                    petElement.classList.remove('happy', 'eating', 'greeting');
                    makeTiredFace();
                } else if (pet.happiness > 80) {
                    petElement.classList.add('happy');
                    petElement.classList.remove('eating', 'greeting');
                    makeHappyFace();
                    messageElement.textContent = "Your pet is very happy!";
                } else {
                    petElement.classList.remove('happy', 'eating', 'greeting');
                    resetFace();
                    messageElement.textContent = "Your pet is doing well!";
                }
            }
        }
        
        // Make the pet's face happy
        function makeHappyFace() {
            petEyes.forEach(eye => {
                eye.classList.add('happy');
            });
            petMouth.classList.add('happy');
        }
        
        // Make the pet's face sad
        function makeSadFace() {
            petEyes.forEach(eye => {
                eye.style.transform = 'translateY(5px)';
            });
            petMouth.style.transform = 'translateY(5px) rotate(180deg)';
        }
        
        // Make the pet's face tired
        function makeTiredFace() {
            petEyes.forEach(eye => {
                eye.style.height = '5px';
                eye.style.borderRadius = '50%';
            });
            petMouth.style.transform = 'translateY(8px)';
            petMouth.style.width = '15px';
        }
        
        // Reset the pet's face to normal
        function resetFace() {
            petEyes.forEach(eye => {
                eye.classList.remove('happy');
                eye.style.transform = '';
                eye.style.height = '';
                eye.style.borderRadius = '';
            });
            petMouth.classList.remove('happy', 'eating');
            petMouth.style.transform = '';
            petMouth.style.width = '';
        }
        
        // Make the pet say something
        function petSay(text, duration = 2000) {
            petSpeech.textContent = text;
            petSpeech.classList.add('show');
            
            setTimeout(() => {
                petSpeech.classList.remove('show');
            }, duration);
        }
        
        // Feed the pet
        feedBtn.addEventListener('click', () => {
            if (pet.isSleeping) {
                messageElement.textContent = "Your pet is sleeping. Wake it up first!";
                return;
            }
            
            pet.hunger = Math.min(100, pet.hunger + 30);
            pet.energy = Math.max(0, pet.energy - 5);
            
            // Eating animation and face
            petElement.classList.add('eating');
            petMouth.classList.add('eating');
            
            // Pet reaction
            petSay("Yum! 🍕", 1500);
            
            setTimeout(() => {
                petElement.classList.remove('eating');
                petMouth.classList.remove('eating');
            }, 1500);
            
            messageElement.textContent = "Yum! Your pet enjoyed the meal.";
            updateUI();
        });
        
        // Play with the pet
        playBtn.addEventListener('click', () => {
            if (pet.isSleeping) {
                messageElement.textContent = "Your pet is sleeping. Wake it up first!";
                return;
            }
            
            if (pet.energy < 10) {
                messageElement.textContent = "Your pet is too tired to play!";
                return;
            }
            
            pet.happiness = Math.min(100, pet.happiness + 30);
            pet.energy = Math.max(0, pet.energy - 15);
            pet.hunger = Math.max(0, pet.hunger - 10);
            
            // Happy animation and face
            petElement.classList.add('happy');
            makeHappyFace();
            
            // Pet reaction
            petSay("Wheee! 🎾", 2000);
            
            setTimeout(() => {
                petElement.classList.remove('happy');
            }, 2000);
            
            messageElement.textContent = "Your pet had fun playing!";
            updateUI();
        });
        
        // Toggle sleep state
        sleepBtn.addEventListener('click', () => {
            if (pet.isSleeping) {
                pet.isSleeping = false;
                sleepBtn.innerHTML = '<i>😴</i> Sleep';
                
                // Wake up animation
                petElement.classList.add('greeting');
                petSay("Good morning! ☀️", 2000);
                
                setTimeout(() => {
                    petElement.classList.remove('greeting');
                }, 1000);
                
                messageElement.textContent = "Your pet woke up!";
            } else {
                pet.isSleeping = true;
                sleepBtn.innerHTML = '<i>☀️</i> Wake Up';
                
                // Sleep animation
                petSay("Good night! 🌙", 1500);
            }
            updateUI();
        });
        
        // Greet the pet
        greetBtn.addEventListener('click', () => {
            if (pet.isSleeping) {
                messageElement.textContent = "Your pet is sleeping. Wake it up first!";
                return;
            }
            
            // Greeting animation
            petElement.classList.add('greeting');
            makeHappyFace();
            
            // Random greeting messages
            const greetings = ["Hello! 👋", "Hi there! 😊", "Nice to see you! 🐾", "You're my best friend! 💕"];
            const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
            
            petSay(randomGreeting, 2000);
            
            // Small happiness boost
            pet.happiness = Math.min(100, pet.happiness + 5);
            
            setTimeout(() => {
                petElement.classList.remove('greeting');
                resetFace();
            }, 1000);
            
            messageElement.textContent = "Your pet is happy to see you!";
            updateUI();
        });
        
        // Game loop to gradually change pet stats
        function gameLoop() {
            if (!pet.isSleeping) {
                pet.hunger = Math.max(0, pet.hunger - 1);
                pet.happiness = Math.max(0, pet.happiness - 0.5);
                pet.energy = Math.max(0, pet.energy - 0.7);
            } else {
                pet.energy = Math.min(100, pet.energy + 2);
                pet.hunger = Math.max(0, pet.hunger - 0.5);
            }
            
            updateUI();
        }
        
        // Start the game loop
        setInterval(gameLoop, 3000);
        
        // Initialize UI
        updateUI();
        
        // Initial greeting after a short delay
        setTimeout(() => {
            if (!pet.isSleeping) {
                petSay("Hi! I'm your new pet! 🐾", 3000);
            }
        }, 1000);
   