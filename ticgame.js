let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let msg =  document.querySelector(".msg");
let newGame = document.querySelector(".new");
let msgCont = document.querySelector(".msg-cont");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

const resetGame = () => {
    turnO == true;
    enabledBox();
    msgCont.classList.add("hide");
    msg.classList.add("hide");
    newGame.classList.add("hide");


}
boxes.forEach((box) => {
    box.addEventListener ("click",() =>{
        console.log("box 1");
        if (turnO === true){
            box.innerText = "X";
            turnO = false;
        } else {
            box.innerText = "O";
            turnO = true;
        }
        box.disabled = true;
        checkWin(); 
        
    })
});


const disabledBox = () =>{
    for (let box of boxes){
        box.disabled = true;
    }
}
const enabledBox = () =>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWin = () =>{
    msgCont.classList.remove("hide");
    msg.classList.remove("hide");
    msgCont.innerText = `congratulation, winner `;
    newGame.classList.remove("hide");
    disabledBox();
}

const checkWin = () =>{
    for (pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if ( pos1Val != "" && pos2Val !="" && pos3Val !=""){
            if (pos1Val === pos2Val && pos2Val === pos3Val){
                console.log(`winner is ${pos1Val}`);
                showWin(pos1Val);
            }
        }
    }
}


newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
