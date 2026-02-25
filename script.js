let boxs = document.querySelectorAll(".box");
let reset = document.querySelector("#button");
let newGameBtn = document.querySelector("#new-game")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let turn = "X" ;
const winPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
]
boxs.forEach((box)=>{
  box.addEventListener("click", ()=>{
  if(turn == "X"){
    turn = "O";
    // console.log("it's O turn");
    box.innerText="X";
    box.disabled = true;
  }
  else{
    turn = "X";
    // console.log("it's X turn");
    box.innerText="O"
    box.disabled = true;
  }
  winner();

});
});

reset.addEventListener("click", ()=>{
  turn = "X";
  unableBoxes();
  msg.innerText="";
  msgContainer.classList.add("hide");

})
newGameBtn.addEventListener("click", ()=>{
  turn = "X";
  unableBoxes();
  msg.innerText="";
  msgContainer.classList.add("hide");

})

const winner = ()=>{
  winPatterns.forEach((pattern)=>{
    let patt1 = boxs[pattern[0]].innerText;
    let patt2 = boxs[pattern[1]].innerText;
    let patt3 = boxs[pattern[2]].innerText;
    if(patt1 !="" && patt2 != "" && patt3 != ""){
      if(patt1 === patt2 && patt2 === patt3){
        showWinner(patt1);
      }
    }
    
    
  
  })
}

const showWinner = (winner)=>{
  msg.innerText=`Congratulations, ${winner} is winner`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}

const disableBoxes = ()=>{
  boxs.forEach((box)=>{
    box.disabled=true;
  })
}

const unableBoxes = ()=>{
  boxs.forEach((box)=>{
    box.innerText=""
    box.disabled=false;
  })
}