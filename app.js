let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const genCompchoice=()=>{
    const options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random()*3); // this will generate number automatically from 0 to 2
    return options[randIdx];
}


const drawGame=()=>{
    console.log("Game was draw.");
    msg.innerText="Game was draw.Play again/";
    msg.style.backgroundColor="black";
};


const showWinner=(userWin,userchoice,compchoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You lose");
        msg.innerText=`You lose. ${compchoice} beats your ${userchoice}`;
         msg.style.backgroundColor="red";
    }
}



const playgame=(userchoice)=>{
    console.log("user choice", userchoice);

    //Generate computer choice
    const compchoice=genCompchoice();
    console.log("comp choice", compchoice);


    if(userchoice===compchoice){
         //Draw game
         drawGame();
}else{
    let userWin=true;
    if(userchoice==="rock"){
        //scissor,paper
        userWin=compchoice==="paper"?false:true;
    }else if(userchoice==="paper"){
        //rock,scissor
        userWin=compchoice==="scissor"?false:true;
    }else{
        //rock/paper
        userWin=compchoice==="rock"?false:true;
    }
    showWinner(userWin,userchoice,compchoice);
}


};




choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    });
});