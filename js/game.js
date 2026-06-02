const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const SIZE = 5;
const GAP = 100;
const RADIUS = 10;

const players = { BLACK: "Player 1", RED: "Player 2" };
let currentPlayer = players.BLACK;
let selectedNode = null;

class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.piece = null;
  }
}

const board = [];

// Create board
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    board.push(new Node(x, y));
  }
}

// Initial pieces
board.forEach(n => {
  if (n.y < 2) n.piece = players.BLACK;
  if (n.y > 2) n.piece = players.RED;

  // ➕ EXTRA BLACK pieces (middle row, left side)
  if (n.y === 2 && (n.x === 0 || n.x === 1)) {
    n.piece = players.BLACK;
  }

  // ➕ EXTRA RED pieces (middle row, right side)
  if (n.y === 2 && (n.x === 3 || n.x === 4)) {
    n.piece = players.RED;
  }
});

// Draw board
function draw() {
  ctx.clearRect(0,0,500,500);

  // Lines
  board.forEach(n => {
    board.forEach(m => {
      if (Math.abs(n.x - m.x) <= 1 && Math.abs(n.y - m.y) <= 1) {
        ctx.beginPath();
        ctx.moveTo(n.x * GAP + 50, n.y * GAP + 50);
        ctx.lineTo(m.x * GAP + 50, m.y * GAP + 50);
        ctx.strokeStyle = "#aaa";
        ctx.stroke();
      }
    });
  });

  // Nodes
  board.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x * GAP + 50, n.y * GAP + 50, RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "black";
    ctx.fill();
    console.log(n.piece);
    if (n.piece) {
      ctx.beginPath();
      ctx.arc(n.x * GAP + 50, n.y * GAP + 50, 20, 0, Math.PI * 2);
      ctx.fillStyle = n.piece === players.BLACK ? "black" : "red";
      ctx.fill();
    }
  });
}

draw();

// Click handling
canvas.addEventListener("click", e => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.round((e.clientX - rect.left - 50) / GAP);
  const y = Math.round((e.clientY - rect.top - 50) / GAP);

  const node = board.find(n => n.x === x && n.y === y);
  if (!node) return;

  if (!selectedNode && node.piece === currentPlayer) {
    selectedNode = node;
  }
  else if (selectedNode && node.piece === null) {
    move(selectedNode, node);
    selectedNode = null;
  }

  draw();
  updateCount();
});

// Move logic
function move(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  // NORMAL MOVE
  if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) {
    to.piece = from.piece;
    from.piece = null;
    switchTurn();
    draw();
    return;
  }

  // CAPTURE MOVE
  if (Math.abs(dx) === 2 || Math.abs(dy) === 2) {
    const mid = board.find(
      n => n.x === from.x + dx / 2 && n.y === from.y + dy / 2
    );

    if (mid && mid.piece && mid.piece !== from.piece) {
      // remove opponent
      mid.piece = null;

      // move piece
      to.piece = from.piece;
      from.piece = null;

      draw();

      // switch turn AFTER 5 seconds
      setTimeout(() => {
        switchTurn();
        draw();
      }, 5000);
    }
  }
}


function switchTurn() {
  currentPlayer =
    currentPlayer === players.BLACK ? players.RED : players.BLACK;

  document.getElementById("turn").innerText =
    "Turn: " + currentPlayer;
}



function updateCount() {
  let black = 0, red = 0;

  board.forEach(n => {
    if (n.piece === players.BLACK) black++;
    if (n.piece === players.RED) red++;
  });

  document.getElementById("count").innerText =
    `Black: ${black} | Red: ${red}`;
}

