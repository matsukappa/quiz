let questions = [];

async function loadQuestions(){
    const params = new URLSearchParams(location.search);
    const genre = params.get("genre");
    console.log(genre);
    const response = await fetch(`words/${genre}.json`);
    questions = await response.json();

    loadQuestion();
}


const cards = document.querySelectorAll(".card");
const field = document.getElementById("field");
const retryBtn = document.getElementById("retryBtn");
const nextBtn  = document.getElementById("nextBtn");
let currentQuestion = 0;
let gameEnd = false;
let remainingWrongCards = 0;

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    gameEnd = false;
    nextBtn.hidden = true;
    if(currentQuestion < questions.length){
        document.getElementById("message").innerHTML = "";
    } else {
        document.getElementById("question").innerHTML = "";
        document.getElementById("progress").textContent = "😸".repeat(questions.length)
        document.getElementById("message")
            .innerHTML =
            "<h1>😻 全問クリア！</h1>";

        field.innerHTML = "";
        nextBtn.hidden = true;  
        createConfetti();
        return;
    }
    loadQuestion();
});

retryBtn.addEventListener("click", () => {
    gameEnd = false;
    document.getElementById("message").innerHTML = "";
    retryBtn.hidden = true;
    loadQuestion();
});

function loadQuestion(){
    field.innerHTML = "";
    gameEnd = false;
    const choices = questions[currentQuestion].choices;
    remainingWrongCards = 
        choices.filter(choice =>
            !choice.correct
        ).length;

    choices.sort(() => Math.random() - 0.5);
    document.getElementById("progress").textContent =
        "😸".repeat(currentQuestion ) +
        "🟡".repeat(1) +
        "〇".repeat(questions.length - currentQuestion - 1);
    document.getElementById("question").textContent = questions[currentQuestion].question;
    choices.forEach(choice => {

        const card = document.createElement("div");
        card.className = "card";
        card.textContent = choice.text;
        card.dataset.correct =  choice.correct;
        
        const angle =  Math.random() * 10 - 5;

        card.style.transform = `rotate(${angle}deg)`;

        card.addEventListener("click", (event) => {
            if(gameEnd){
                return;
            }
            const isCorrect =
                card.dataset.correct === "true";

            if(isCorrect){
                card.style.background = "#ffb3b3";
                document.getElementById("message").innerHTML = "<h1>🙀</h1>";
                gameEnd = true;
                document.getElementById("retryBtn").hidden = false;
            }else{
                card.style.background = "rgb(243, 230, 167)";
                
                //火花
                const particles = ["💥","🔥"];
                for(let i=0;i<8;i++){
                    const p = document.createElement("div");
                    p.textContent = particles[Math.floor(Math.random()*particles.length)];

                    p.style.position = "fixed";
                    p.style.left = event.clientX + "px";
                    p.style.top = event.clientY + "px";

                    document.body.appendChild(p);

                    const x = (Math.random()-0.5)*200;
                    const y = (Math.random()-0.5)*200;

                    p.animate([
                        {transform:"translate(0,0)", opacity:1},
                        {transform:`translate(${x}px,${y}px)`, opacity:0}
                    ],{
                        duration:400
                    });
                    setTimeout(()=>p.remove(),300);
                }

                card.style.opacity = "0.8";
                card.style.transform = "scale(0.9)";
                setTimeout(() => {
                    card.style.visibility = "hidden";
                    remainingWrongCards--;
                    checkClear();                
                }, 300);                      
            }
        });
        field.appendChild(card);
    });
}
function checkClear(){

    if(remainingWrongCards === 0){
        document.getElementById("message").innerHTML = "<h1>😼CLEAR!</h1>";
        nextBtn.hidden = false; 
        gameEnd = true;     
    }
}

function createConfetti() {
  for(let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    const emojis = ["😸", "😻", "🐶", "😼", "😽"];
    confetti.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    confetti.style.left = Math.random() * 100 + "vw";

    confetti.style.animationDuration =
      (Math.random() * 8 + 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 10000);
  }
}

loadQuestions();