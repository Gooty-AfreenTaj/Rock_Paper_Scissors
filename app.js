let choices=document.querySelectorAll(".choice");
let win=document.querySelector(".who-win");
let Choices=document.querySelector(".choices");
let compare=document.querySelector(".compare");
let refresh=document.querySelector("#refresh");
let moves=document.querySelectorAll(".moves")
let picture=document.querySelectorAll(".picture");
let pic1=document.querySelector("#pic1");
let pic2=document.querySelector("#pic2");
let generate=document.querySelector("#generate");
let images=document.querySelectorAll("img");
refresh.classList.add("hide");
compare.classList.add("hide");
let userChoice=null;
let compchoice=null;

const Draw=()=>{
    console.log("Game was draw");
    win.innerText="Game was a Draw! Play Again";
    win.style.backgroundColor="#1D1128";
    win.style.color="#ffffff";
    refresh.classList.remove("hide");
    refresh.innerText="Refresh";
    pic1.classList.add(userChoice);
    pic2.classList.add(compchoice);
}
const reset=()=>{
    console.log("your score got reset");
    win.innerText="Select Your Move";
    win.style.backgroundColor="#1D1128";
    win.style.color="#ffffff";
    refresh.classList.add("hide");
    compare.classList.add("hide");
    choices.forEach((choice)=>{
        choice.style.backgroundColor="transparent";
        rev();
        clearchoices();
    })
    userChoice=null;
}
refresh.addEventListener("click",()=>{
    reset();
})
const showWinner=(userWin,userChoice,compchoice)=>{
    if(userWin){
        console.log("You win");
        win.innerText=`You win!! ${userChoice} beats ${compchoice}`;
        win.style.backgroundColor="#15616D";
        win.style.color="#ffffffff";
    }
    else{
        console.log("You Lost");
        win.innerText=`You lost!! ${compchoice} beats ${userChoice}`;
        win.style.backgroundColor="#A51C30";
        win.style.color="#ffffffff";
    } 
    refresh.classList.remove("hide");
}
const playGame=(userChoice)=>{
    console.log("user's choice",userChoice);
    let compchoice=computerChoice();
    console.log("Computer's choice",compchoice);
    clearchoices();
    let userWin=true;
    if(userChoice===compchoice){
        Draw();
        pic1.classList.add(userChoice);
        pic2.classList.add(compchoice);
    }
    else{
        userWin=true;
        if(userChoice==="rock"){
        userWin=compchoice==="paper" ? false :true;
        }
        else if(userChoice==="paper"){
        userWin=compchoice==="scissors" ? false :true;
        }
        else if(userChoice==="scissors"){
        userWin=compchoice==="rock" ? false :true;
        }console.log(`${userChoice}`);
        pic1.classList.add(userChoice);
        pic2.classList.add(compchoice);
         showWinner(userWin,userChoice,compchoice);
    }
}
const trans=()=>{
     Choices.style.marginTop="-1rem";
    choices.forEach((choice)=>{
        choice.style.transform="scale(0.9)";
        choice.style.transition="transform 1s ease-in 0s";
    })
    images.forEach(img => {
         img.style.transform = "scale(0.9)";
        img.style.transition = "transform 1s ease-in-out 0s";
    });
    moves.forEach(move => {
        move.style.transform = "scale(0.9)";
        move.style.transition="transform 0.5s ease-in 0s";
    })
}
const rev=()=>{
     Choices.style.marginTop="1rem";
     choices.forEach((choice)=>{
        choice.style.transform="scale(1)";
        choice.style.transition="transform 1s ease-in 0s";
    })
    images.forEach(img => {
        img.style.transform = "scale(1)";
        img.style.transition = "transform 1s ease-in 0s";
    })
    moves.forEach(move => {
        move.style.transform = "scale(1)";
        move.style.transition="transform 1s ease-in 0s"
    })
}

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        userChoice = choice.getAttribute("id");
        win.innerText = "Generate";
        choices.forEach(c => c.style.backgroundColor = "transparent");
        choice.style.backgroundColor = "rgba(127, 76, 175, 0.6)";
    });
});

generate.addEventListener("click", () => {
    if (!userChoice) {
        alert("Select a choice first!");
        return;
    }
    compare.classList.remove("hide");
    refresh.classList.remove("hide");
    trans();
    playGame(userChoice);
});

const computerChoice=()=>{
    let arr=["rock", "paper", "scissors"];
    let num=Math.floor(Math.random()*3);
    let compchoice=arr[num];
    console.log(compchoice);
    pic2.classList.add(`${compchoice}`);
    return compchoice;
}
const allChoices=["rock","paper","scissors"];
const clearchoices=()=>{
    allChoices.forEach((choice)=>{
        pic1.classList.remove(choice);
        pic2.classList.remove(choice);
    })
}