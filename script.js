// =======================
// SOUND + MUSIC
// =======================
const bg = document.getElementById("bgMusic");
const rightSound = document.getElementById("rightSound");
const wrongSound = document.getElementById("wrongSound");
const tickSound = document.getElementById("tickSound");

function playMusic() {
  bg.play().catch(()=>{});
}

// =======================
// HEART ANIMATION
// =======================
function createHeart(){
  const heart = document.createElement("div");
  heart.className="heart";
  heart.style.left = Math.random()*100 + "vw";
  heart.innerText="❤️";
  document.body.appendChild(heart);
  setTimeout(()=> heart.remove(), 7000);
}
setInterval(createHeart, 600);

// =======================
// QUIZ
// =======================
let current = 0, score = 0;
let timer;
const TIMER_DURATION = 10; // detik
let timeLeft = TIMER_DURATION;

const questionBox = document.getElementById("questionBox");
const optionsDiv = document.getElementById("options");

const timerDisplay = document.createElement("p");
timerDisplay.style.fontSize="20px";
timerDisplay.style.margin="5px";

function startTimer(){
  timeLeft = TIMER_DURATION;
  timerDisplay.innerText = "⏱️ " + timeLeft + " detik";
  questionBox.appendChild(timerDisplay);

  clearInterval(timer);
  timer = setInterval(()=>{
    timeLeft--;
    tickSound.play();
    if(timeLeft<=0){
      clearInterval(timer);
      checkAnswer(null); // auto lanjut
    } else {
      timerDisplay.innerText = "⏱️ " + timeLeft + " detik";
    }
  }, 1000);
}

function loadQuiz() {
  playMusic(); // musik otomatis start
  questionBox.innerHTML = `<h2>${quiz[current].q}</h2>`;
  optionsDiv.innerHTML="";
  startTimer();

  quiz[current].choices.forEach(c => {
    const btn = document.createElement("button");
    btn.innerText = c;
    btn.onclick = () => checkAnswer(c);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(choice) {
  clearInterval(timer);
  // suara benar / salah
  if(choice === quiz[current].answer){
    score++;
    rightSound.play();
  } else {
    wrongSound.play();
  }
  current++;
  if(current < quiz.length) {
    loadQuiz();
  } else {
    finishQuiz();
  }
}

// =======================
// Quiz Data
// =======================
const quiz = [
  {
    q:"Tempat biru & seperti burung, malam-malam kita bertemu di sana?",
    choices:["INSTAGRAM","TELEGRAM","FACEBOOK","WHATSAPP"],
    answer:"TELEGRAM"
  },
  {
    q:"Kesukaan Ardi Kamal Karima apa?",
    choices:["MAKAN NASI","MINUM SUSU :)","TIDUR","NONTON"],
    answer:"MINUM SUSU :)"
  },
  {
    q:"Alasan kita bisa dekat kenapa ya?",
    choices:["KEBETULAN","JATUH CINTA BJIR","KASIH SAYANG","SENANG"],
    answer:"JATUH CINTA BJIR"
  },
  {
    q:"Hadiah romantis bagi Ardi kira-kira apa coba?",
    choices:["BUKU","RIZKY MIZALNI","BUNGA","PERMEN"],
    answer:"RIZKY MIZALNI"
  },
  {
    q:"Kalo Kesukaan Rizky Mizalni Caniago Tau gak kamu apa?",
    choices:["CINEMA","JELAS ARDI KAMAL KARIMA!","MEMBACA","BERLARI"],
    answer:"JELAS ARDI KAMAL KARIMA!"
  }
];

// =======================
// FINISH
// =======================
function finishQuiz() {
  document.getElementById("quizSection").classList.add("hidden");
  document.getElementById("comingSoon").classList.remove("hidden");

  setTimeout(()=>{
    document.getElementById("comingSoon").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");
  },2000);
}

// =======================
// GALERI
// =======================
document.getElementById("toGallery").onclick = () => {
  document.getElementById("result").classList.add("hidden");
  document.getElementById("gallerySection").classList.remove("hidden");

  document.getElementById("photos").innerHTML="";
  const imgs=[
    "photo1.jpg","photo2.jpg","photo3.jpg",
    "photo4.jpg","photo5.jpg","photo6.jpg",
    "photo7.jpg","photo8.jpg","photo9.jpg","photo10.jpg"
  ];
  imgs.forEach(src=>{
    const img=document.createElement("img");
    img.src=src;
    img.className="photo";
    document.getElementById("photos").appendChild(img);
  });
};

// =======================
// SURAT CINTA MODAL
// =======================
document.getElementById("openLetterBtn").onclick = () => {
  document.getElementById("letterModal").classList.remove("hidden");
};
document.getElementById("closeLetterBtn").onclick = () => {
  document.getElementById("letterModal").classList.add("hidden");
};

// =======================
// RESTART
// =======================
document.getElementById("restartBtn").onclick = () => location.reload();

// =======================
// SHARE ke WA / IG
// =======================
document.getElementById("shareWA").onclick = () => {
  const text = encodeURIComponent("Aku baru aja ngerjain quiz Valentine dan jawab semuanya benar! 💖");
  window.open("https://api.whatsapp.com/send?text="+text,"_blank");
};
document.getElementById("shareIG").onclick = () => {
  window.open("https://www.instagram.com/","_blank");
};

loadQuiz();