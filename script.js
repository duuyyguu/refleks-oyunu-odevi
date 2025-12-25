// Objeler ve bilgileri - 10 adet
const objects = [
    { 
        name: "Sıcak Soba", 
        emoji: "🔥", 
        shouldPull: true,
        description: "Yüksek sıcaklıkta yanık oluşturabilir",
        explanation: "Sıcak soba cildi yakabilir. Sinir sistemi bu tehlikeyi algılar ve refleks olarak eli hemen geri çeker. Bu bir koruyucu reflekstir." 
    },
    { 
        name: "İğne", 
        emoji: "🪡", 
        shouldPull: true,
        description: "Sivri ucu batabilir ve acıtabilir",
        explanation: "İğne batarsa acı verir ve kan çıkmasına neden olur. Vücut bu tehlikeyi algılayınca refleks olarak eli çeker." 
    },
    { 
        name: "Sevimli Kedi", 
        emoji: "🐱", 
        shouldPull: false,
        description: "Yumuşak tüylü evcil hayvan",
        explanation: "Kedi yumuşak ve zararsızdır. Dokunmak tehlike oluşturmaz, bu yüzden refleks tepkisi gereksizdir." 
    },
    { 
        name: "Kaynar Su", 
        emoji: "♨️", 
        shouldPull: true,
        description: "100°C sıcaklıkta kaynayan su",
        explanation: "Kaynar su ciddi yanıklara neden olabilir. Vücut yüksek sıcaklığı algılayınca anında refleks tepkisi verir." 
    },
    { 
        name: "Pamuklu Top", 
        emoji: "🧸", 
        shouldPull: false,
        description: "Yumuşak ve zararsız oyuncak",
        explanation: "Pamuklu oyuncak tamamen güvenlidir. Herhangi bir tehlike oluşturmadığı için refleks tepkisi gerekmez." 
    },
    { 
        name: "Arı", 
        emoji: "🐝", 
        shouldPull: true,
        description: "İğnesi ile sokabilir",
        explanation: "Arı sokması ağrılı olabilir ve alerjik tepkilere yol açabilir. Vücut bu tehdidi algılayınca koruyucu refleks devreye girer." 
    },
    { 
        name: "Balon", 
        emoji: "🎈", 
        shouldPull: false,
        description: "Renkli ve hafif parti balonu",
        explanation: "Balon tamamen zararsızdır. Dokunmak hiçbir tehlike oluşturmaz, refleks tepkisi gereksizdir." 
    },
    { 
        name: "Sıcak Tava", 
        emoji: "🍳", 
        shouldPull: true,
        description: "Ocakta ısınmış metal tava",
        explanation: "Sıcak metal ciddi yanıklara neden olur. Derinizdeki ısı reseptörleri tehlikeyi algılar ve refleks devreye girer." 
    },
    { 
        name: "Kaktüs", 
        emoji: "🌵", 
        shouldPull: true,
        description: "Dikenleri batabilir",
        explanation: "Kaktüs dikenleri cilde batabilir ve acıtabilir. Vücut bu tehlikeyi algılayınca eli geri çeker." 
    },
    { 
        name: "Peluş Ayı", 
        emoji: "🧸", 
        shouldPull: false,
        description: "Yumuşak oyuncak ayı",
        explanation: "Peluş oyuncaklar yumuşak ve güvenlidir. Tehlike olmadığından refleks tepkisi gerekmez." 
    }
];

// Oyun durumu
let currentQuestionIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let isAnswered = false;

// DOM Elemanları
const objectEl = document.getElementById('object');
const objectNameEl = document.getElementById('object-name');
const objectDescEl = document.getElementById('object-desc');
const dangerBadge = document.getElementById('danger-badge');
const handEl = document.getElementById('hand');
const statusTextEl = document.getElementById('status-text');
const reflexStatusEl = document.getElementById('reflex-status');

const btnPull = document.getElementById('btn-pull');
const btnNoPull = document.getElementById('btn-no-pull');

const resultPanel = document.getElementById('result-panel');
const resultIcon = document.getElementById('result-icon');
const resultTitle = document.getElementById('result-title');
const resultExplanationText = document.getElementById('result-explanation-text');
const infoType = document.getElementById('info-type');
const infoAnswer = document.getElementById('info-answer');

const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const correctCountEl = document.getElementById('correct-count');
const wrongCountEl = document.getElementById('wrong-count');

const finalScreen = document.getElementById('final-screen');
const trophyIcon = document.getElementById('trophy-icon');
const finalTitle = document.getElementById('final-title');
const finalPercentage = document.getElementById('final-percentage');
const finalCorrect = document.getElementById('final-correct');
const finalTotal = document.getElementById('final-total');
const finalMessage = document.getElementById('final-message');

// Oyunu başlat
function initGame() {
    // Objeleri karıştır
    shuffleArray(objects);
    
    currentQuestionIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    updateScore();
    updateProgress();
    loadQuestion();
    finalScreen.classList.add('hidden');
}

// Diziyi karıştır
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Soruyu yükle
function loadQuestion() {
    const current = objects[currentQuestionIndex];
    
    // Reset
    isAnswered = false;
    btnPull.disabled = false;
    btnNoPull.disabled = false;
    resultPanel.classList.add('hidden');
    
    // Animasyonları sıfırla
    objectEl.classList.remove('approaching');
    handEl.classList.remove('pull-back', 'stay');
    
    // Force reflow
    void objectEl.offsetWidth;
    void handEl.offsetWidth;
    
    // Objeyi ayarla
    objectEl.textContent = current.emoji;
    objectNameEl.textContent = current.name;
    objectDescEl.textContent = current.description;
    
    // Tehlike badge'ini ayarla
    if (current.shouldPull) {
        dangerBadge.textContent = '⚠️ Tehlikeli';
        dangerBadge.classList.remove('safe');
    } else {
        dangerBadge.textContent = '✅ Güvenli';
        dangerBadge.classList.add('safe');
    }
    
    // Status metinlerini sıfırla
    statusTextEl.textContent = 'Obje ele yaklaşıyor...';
    reflexStatusEl.textContent = 'Bekleniyor...';
    
    // Obje yaklaşma animasyonu
    setTimeout(() => {
        objectEl.classList.add('approaching');
    }, 300);
    
    // Progress güncelle
    updateProgress();
}

// Cevap ver
function answer(pulledHand) {
    if (isAnswered) return;
    isAnswered = true;
    
    const current = objects[currentQuestionIndex];
    const isCorrect = pulledHand === current.shouldPull;
    
    // Butonları devre dışı bırak
    btnPull.disabled = true;
    btnNoPull.disabled = true;
    
    // El animasyonu
    if (current.shouldPull) {
        handEl.classList.add('pull-back');
        statusTextEl.textContent = '⚡ Tehlike algılandı!';
        reflexStatusEl.textContent = 'El geri çekildi!';
    } else {
        handEl.classList.add('stay');
        statusTextEl.textContent = '😊 Güvenli temas';
        reflexStatusEl.textContent = 'El yerinde kaldı';
    }
    
    // Skoru güncelle
    if (isCorrect) {
        correctCount++;
    } else {
        wrongCount++;
    }
    updateScore();
    
    // Sonucu göster
    setTimeout(() => {
        showResult(isCorrect, current);
    }, 600);
}

// Sonucu göster
function showResult(isCorrect, object) {
    resultPanel.classList.remove('hidden', 'correct', 'wrong');
    resultPanel.classList.add(isCorrect ? 'correct' : 'wrong');
    
    if (isCorrect) {
        resultIcon.textContent = '✅';
        resultTitle.textContent = 'Doğru Cevap!';
    } else {
        resultIcon.textContent = '❌';
        resultTitle.textContent = 'Yanlış Cevap!';
    }
    
    resultExplanationText.textContent = object.explanation;
    
    // Info alanları
    if (object.shouldPull) {
        infoType.textContent = 'Tehlikeli';
        infoType.className = 'info-value danger';
        infoAnswer.textContent = 'Çekmeli';
    } else {
        infoType.textContent = 'Güvenli';
        infoType.className = 'info-value safe';
        infoAnswer.textContent = 'Çekmemeli';
    }
    
    // Son soru mu?
    const btnNext = document.getElementById('btn-next');
    if (currentQuestionIndex >= objects.length - 1) {
        btnNext.innerHTML = '<span>Sonuçları Gör</span><span class="next-arrow">🏆</span>';
    } else {
        btnNext.innerHTML = '<span>Sonraki Soru</span><span class="next-arrow">→</span>';
    }
}

// Sonraki soru
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex >= objects.length) {
        showFinalScreen();
    } else {
        loadQuestion();
    }
}

// Skoru güncelle
function updateScore() {
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
}

// Progress güncelle
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / objects.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `${currentQuestionIndex + 1} / ${objects.length}`;
}

// Final ekranı
function showFinalScreen() {
    finalScreen.classList.remove('hidden');
    
    const percentage = Math.round((correctCount / objects.length) * 100);
    finalPercentage.textContent = percentage;
    finalCorrect.textContent = correctCount;
    finalTotal.textContent = objects.length;
    
    if (percentage === 100) {
        trophyIcon.textContent = '🏆';
        finalTitle.textContent = 'Mükemmel!';
        finalMessage.textContent = 'Tüm soruları doğru cevapladın! Refleksler konusunda uzmansın!';
    } else if (percentage >= 80) {
        trophyIcon.textContent = '🎉';
        finalTitle.textContent = 'Harika!';
        finalMessage.textContent = 'Çok iyi bir performans gösterdin!';
    } else if (percentage >= 60) {
        trophyIcon.textContent = '👍';
        finalTitle.textContent = 'İyi!';
        finalMessage.textContent = 'Güzel bir başlangıç, biraz daha pratik yapabilirsin!';
    } else if (percentage >= 40) {
        trophyIcon.textContent = '💪';
        finalTitle.textContent = 'Çalışmaya Devam!';
        finalMessage.textContent = 'Refleksler konusunu tekrar gözden geçirebilirsin.';
    } else {
        trophyIcon.textContent = '📚';
        finalTitle.textContent = 'Tekrar Dene!';
        finalMessage.textContent = 'Refleksler konusunu öğrenmek için tekrar oyna!';
    }
}

// Oyunu yeniden başlat
function restartGame() {
    initGame();
}

// Sayfa yüklendiğinde oyunu başlat
window.addEventListener('load', initGame);
