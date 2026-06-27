const emojis = [
'🍎','🍌','🍇','🍉',
'🍎','🍌','🍇','🍉'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timer;

const game = document.getElementById("game");
const moveCounter = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=[array[j],array[i]];
    }

    return array;
}

function startTimer(){

    clearInterval(timer);

    timer=setInterval(()=>{
        seconds++;
        timerDisplay.textContent=seconds;
    },1000);

}

function createBoard(){

    game.innerHTML="";

    shuffle(emojis);

    emojis.forEach(emoji=>{

        const card=document.createElement("div");

        card.classList.add("card");

        card.dataset.emoji=emoji;

        card.innerHTML="?";

        card.addEventListener("click",flipCard);

        game.appendChild(card);

    });

}

function flipCard(){

    if(lockBoard) return;

    if(this===firstCard) return;

    if(this.classList.contains("matched")) return;

    this.innerHTML=this.dataset.emoji;

    this.classList.add("flipped");

    if(firstCard==null){

        firstCard=this;

        return;
    }

    secondCard=this;

    moves++;

    moveCounter.textContent=moves;

    checkMatch();

}

function checkMatch(){

    if(firstCard.dataset.emoji===secondCard.dataset.emoji){

        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        firstCard=null;

        secondCard=null;

        matches++;

        if(matches===4){

            clearInterval(timer);

            setTimeout(()=>{
                alert(`🎉 You Won!

Moves: ${moves}
Time: ${seconds} seconds`);
            },300);

        }

    }else{

        lockBoard=true;

        setTimeout(()=>{

            firstCard.innerHTML="?";
            secondCard.innerHTML="?";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard=null;
            secondCard=null;

            lockBoard=false;

        },900);

    }

}

function restartGame(){

    firstCard=null;
    secondCard=null;
    lockBoard=false;
    moves=0;
    matches=0;
    seconds=0;

    moveCounter.textContent=0;
    timerDisplay.textContent=0;

    startTimer();

    createBoard();

}

document.getElementById("restart").addEventListener("click",restartGame);

restartGame();