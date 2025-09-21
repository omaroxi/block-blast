const board = document.getElementById('board');
let cells = [];

function createBoard(){
  board.innerHTML = '';
  cells = [];
  for(let i=0;i<100;i++){
    const div=document.createElement('div');
    div.className='cell';
    div.addEventListener('click', ()=>toggleCell(div));
    board.appendChild(div);
    cells.push(div);
  }
}
function toggleCell(cell){
  cell.classList.toggle('filled');
}
document.getElementById('restart').onclick=createBoard;
createBoard();
