let board=[]
let size=4

let score=0
let highScore = localStorage.getItem("highScore") || 0

const boardDiv=document.getElementById("board")
const scoreSpan=document.getElementById("score")

function startGame(){

board=[]

for(let i=0;i<size;i++){

board[i]=[]

for(let j=0;j<size;j++){

board[i][j]=0

}

}

addTile()
addTile()

drawBoard()

}

function drawBoard(){

boardDiv.innerHTML=""

for(let i=0;i<size;i++){

for(let j=0;j<size;j++){

let tile=document.createElement("div")

tile.className="tile tile-"+board[i][j]

tile.innerText=board[i][j]==0?"":board[i][j]

boardDiv.appendChild(tile)

}

}

scoreSpan.innerText=score

document.getElementById("highScore").innerText=highScore

}

function addTile(){

let empty=[]

for(let i=0;i<size;i++){

for(let j=0;j<size;j++){

if(board[i][j]==0){

empty.push({x:i,y:j})

}

}

}

if(empty.length==0) return

let spot=empty[Math.floor(Math.random()*empty.length)]

board[spot.x][spot.y]=Math.random()<0.9?2:4

}

function slide(row){

row=row.filter(v=>v)

for(let i=0;i<row.length-1;i++){

if(row[i]==row[i+1]){

row[i]*=2

score+=row[i]

row[i+1]=0

}

}

row=row.filter(v=>v)

while(row.length<size){

row.push(0)

}

return row

}

function moveLeft(){

for(let i=0;i<size;i++){

board[i]=slide(board[i])

}

}

function reverse(){

for(let i=0;i<size;i++){

board[i].reverse()

}

}

function rotate(){

let newBoard=[]

for(let i=0;i<size;i++){

newBoard[i]=[]

for(let j=0;j<size;j++){

newBoard[i][j]=board[j][i]

}

}

board=newBoard

}

function move(dir){

let old=JSON.stringify(board)

if(dir=="left") moveLeft()

if(dir=="right"){

reverse()

moveLeft()

reverse()

}

if(dir=="up"){

rotate()

moveLeft()

rotate()

}

if(dir=="down"){

rotate()

reverse()

moveLeft()

reverse()

rotate()

}

if(old!=JSON.stringify(board)){

addTile()

drawBoard()

if(score>highScore){

highScore=score

localStorage.setItem("highScore",highScore)

}

checkGame()

}

}

document.addEventListener("keydown",(e)=>{

if(e.key=="ArrowLeft") move("left")

if(e.key=="ArrowRight") move("right")

if(e.key=="ArrowUp") move("up")

if(e.key=="ArrowDown") move("down")

})

let startX,startY

boardDiv.addEventListener("touchstart",(e)=>{

e.preventDefault()

startX=e.touches[0].clientX

startY=e.touches[0].clientY

},{passive:false})

boardDiv.addEventListener("touchend",(e)=>{

e.preventDefault()

let dx=e.changedTouches[0].clientX-startX

let dy=e.changedTouches[0].clientY-startY

if(Math.abs(dx)>Math.abs(dy)){

if(dx>0) move("right")

else move("left")

}else{

if(dy>0) move("down")

else move("up")

}

},{passive:false})

function checkGame(){

for(let i=0;i<size;i++){

for(let j=0;j<size;j++){

if(board[i][j]==0) return

if(j<3 && board[i][j]==board[i][j+1]) return

if(i<3 && board[i][j]==board[i+1][j]) return

}

}

document.getElementById("game-over").classList.remove("hidden")

}

function restartGame(){

score=0

document.getElementById("game-over").classList.add("hidden")

startGame()

}

startGame()