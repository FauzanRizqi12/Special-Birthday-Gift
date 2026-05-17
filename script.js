const pesanMola = "Happy 17th Birthday, Mola 🎉.\n\nBarakallah fii umrik, selamat bertambah usia yaa. Di umur yang ke-17 ini, semoga Allah SWT selalu melimpahkan berkah, kesehatan, dan kemudahan di setiap urusanmu. Tetap jadi Mola yang tenang dan rendah hati seperti biasanya 🎀.\n\nKarena kamu spesial, website ini sengaja aku bikin sendiri dari nol khusus buat hadiah hari bahagiamu ini 😊. Semoga kejutan kecil ini bisa bikin kamu tersenyum hari ini 🧸.\n\nSekali lagi, selamat ulang tahun 🥳. Semoga harimu menyenangkan!";
let typewriterTimeout; 
let isTyping = false;

document.addEventListener("DOMContentLoaded", function() {
    const giftOverlay = document.getElementById('giftOverlay');
    const mainContainer = document.querySelector('.main-container');
     const bgMusic = document.getElementById('bgMusic');

    if (giftOverlay) {
        const triggerExplosion = function(e) {
            
            if (!giftOverlay.classList.contains('igniting')) {
                giftOverlay.classList.add('igniting');

                 if (bgMusic) {
                                     bgMusic.play().then(() => {
                                         console.log("Audio berhasil diputar!");
                                     }).catch(function(error) {
                                         console.log("Audio terblokir sistem:", error);
                                     });
                                 }

                setTimeout(function() {
                    giftOverlay.classList.add('exploded');

                    if (mainContainer) {
                        mainContainer.classList.add('show-content');
                    }
                    createBalloons();
                }, 700);
            }
        };

        giftOverlay.addEventListener('click', triggerExplosion);
    }
});

function createBalloons() {
    let container = document.querySelector('.balloon-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'balloon-container';
        document.body.appendChild(container);
    }

    const colors = ['#aa00ff', '#ed42a8', '#9a13cb', '#e3aafa', '#f134fe'];
    
    const MAX_BALLOONS = 8; 

    function spawnSingleBalloon() {
        const currentBalloons = container.querySelectorAll('.balloon').length;
        if (currentBalloons >= MAX_BALLOONS) return;

        const balloon = document.createElement('div');
        balloon.className = 'balloon';

        const randomX = Math.floor(Math.random() * 90);
        const randomDuration = 8 + Math.random() * 4;
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        balloon.style.left = randomX + 'vw';
        balloon.style.animationDuration = randomDuration + 's';
        balloon.style.backgroundColor = randomColor;

        setTimeout(() => {
            balloon.remove();
        }, randomDuration * 1000);

        container.appendChild(balloon);
    }

    for (let i = 0; i < 2; i++) {
        setTimeout(spawnSingleBalloon, Math.random() * 1500);
    }

    setInterval(() => {
        spawnSingleBalloon();
    }, 4000); 
}

function openOverlay() {
    const overlay = document.getElementById('secretOverlay');
    const textContainer = document.getElementById('typingText');

    textContainer.innerHTML = "";
    textContainer.classList.remove('text-skip-flash');
    clearTimeout(typewriterTimeout);
    overlay.classList.remove('closing');
    overlay.classList.add('open');

    isTyping = true;
    typeWriter(pesanMola, 0);
}

function skipTyping() {
    if (isTyping) {
        clearTimeout(typewriterTimeout);
        
        const textContainer = document.getElementById('typingText');
        textContainer.innerHTML = pesanMola;
        textContainer.classList.add('text-skip-flash');
        
        isTyping = false;
    }
}

function typeWriter(text, i) {
    if (i < text.length) {
        const currentChar = text.charAt(i);
        document.getElementById('typingText').innerHTML += currentChar;
        i++;

        let delay = 40;

        if (currentChar === '.') {
            delay = 700;
        } else if (currentChar === ',') {
            delay = 300;
        }

        typewriterTimeout = setTimeout(function() {
            typeWriter(text, i);
        }, delay);
        
    } else {
        isTyping = false;
    }
}

function closeOverlay() {
    const overlay = document.getElementById('secretOverlay');
    overlay.classList.remove('open');
    overlay.classList.add('closing');
    clearTimeout(typewriterTimeout);
    isTyping = false;
}