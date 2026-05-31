const boardPos={
    one:[0,0],
    two:[0,1],
    three:[0,2],
    four:[1,0],
    five:[1,1],
    six:[1,2],
    seven:[2,0],
    eight:[2,1],
    nine:[2,2]
}

let hasSpace=false;

let board=document.querySelector(".box");
let boardMat=[[0,0,0],[0,0,0],[0,0,0]];
let started=false;
let player1=true;
let h3=document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        started=true;
        if(player1==true){
            h3.innerText="Player 1 to play";
        }else{
            h3.innerText="Player 2 to play";
        }
    }
})

function win(player){
    if(player==1){
        h3.innerHTML="Player 1 Won!!!";
    }else{
        h3.innerHTML="player 2 Won!!!";
    }
    setTimeout(reset,1000);
}

function reset(){
    boardMat = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];
    started=false;
    player1=true;
    for(cell of gridCells){
        cell.classList.remove("cross");
        cell.classList.remove("circle");
        cell.innerHTML="";
    }   
    setTimeout(()=>{
        h3.innerText="Press any key to start game";
    },1000);
}

function gameLogic(){
    hasSpace=false;
        //row
        for(let i=0;i<boardMat.length;i++){
            if((boardMat[i][0]==boardMat[i][1])&&(boardMat[i][1]==boardMat[i][2])&&
                (boardMat[i][0]!=0)
            ){
                win(boardMat[i][0]);
                return;
            }
        }
        //column
        for(let j=0;j<boardMat[0].length;j++){
            if((boardMat[0][j]==boardMat[1][j])&&(boardMat[1][j]==boardMat[2][j])&&
                (boardMat[0][j]!=0)
            ){
                win(boardMat[0][j]);
                return;
            }
        }
        //diagonal
        if(((boardMat[0][0]==boardMat[1][1])&&(boardMat[1][1]==boardMat[2][2])&&(boardMat[0][0]!=0))||
            ((boardMat[2][0]==boardMat[1][1])&&(boardMat[1][1]==boardMat[0][2])&&(boardMat[1][1]!=0))
        ){
            win(boardMat[1][1]);
            return;
        }
        for(let i = 0;i<boardMat.length;i++){
            for(let j=0;j<boardMat[0].length;j++){
                if(boardMat[i][j]==0){
                    hasSpace=true;
                }
            }
        }
        if(!hasSpace){
            h3.innerText="Draw!!!";
            reset();
        }
        // if(boardMat.flat().includes(0))
}

function cross(cell){
    let [row,col]=boardPos[cell.classList[1]];
    if(boardMat[row][col]==0){
        boardMat[row][col]=1;
        console.log(boardMat);
        cell.innerHTML="&#x2573;";
        cell.classList.add("cross");
        player1=!player1;
        h3.innerText = player1 ? "Player 1 to play": "Player 2 to play";
        gameLogic();
    }
}

function circle(cell){
    let [row,col]=boardPos[cell.classList[1]];
    if(boardMat[row][col]==0){
        boardMat[row][col]=2;
        console.log(boardMat);
        cell.innerHTML="&#x25EF;";
        cell.classList.add("circle");
        player1=!player1;
        h3.innerText = player1 ? "Player 1 to play": "Player 2 to play";
        gameLogic();
    }
}

let gridCells = document.querySelectorAll(".cell");

for(cell of gridCells){
    cell.addEventListener("click",function(){
        if(!started){
            return;
        }
        else if(player1){
            cross(this);
        }else{
            circle(this);
        }
    })
}   