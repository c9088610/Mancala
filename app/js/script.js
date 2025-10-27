const rowTop = document.getElementById("row-top");
const rowBottom = document.getElementById("row-bottom");
const store1 = document.getElementById("store-1");
const store2 = document.getElementById("store-2");
const name1 = document.getElementById("name-1");
const name2 = document.getElementById("name-2");
const turnDisplay = document.getElementById("turn-display");
const homeBtn = document.getElementById("home-btn");

homeBtn.addEventListener("click", () => {
  window.location.href = "index.html"; // מחזיר לעמוד הבית
});

let pits = [];
let currentPlayer = 1;
let players = ["שחקן 1", "שחקן 2"];

window.onload = () => {
  const savedP1 = localStorage.getItem("player1");
  const savedP2 = localStorage.getItem("player2");

  if (!savedP1 || !savedP2) {
    alert("לא הוזנו שמות שחקנים! חוזרים לדף הראשי.");
    window.location.href = "index.html";
    return;
  }

  players = [savedP1, savedP2];
  name1.textContent = players[0];
  name2.textContent = players[1];

  initBoard();
  updateTurnDisplay();
};

function initBoard() {
  rowTop.innerHTML = "";
  rowBottom.innerHTML = "";
  store1.innerHTML = "";
  store2.innerHTML = "";
  pits = [];

  // שורה עליונה (שחקן 2)
  for (let i = 12; i > 6; i--) {
    const pit = createPit(i);
    rowTop.appendChild(pit);
    pits[i] = pit;
  }

  // שורה תחתונה (שחקן 1)
  for (let i = 0; i < 6; i++) {
    const pit = createPit(i);
    rowBottom.appendChild(pit);
    pits[i] = pit;
  }

  // הוספת 4 אבנים לכל פיט חוץ מהחניות
  for (let i = 0; i < 14; i++) {
    if (i !== 6 && i !== 13)
      addStonesToPit(pits[i], 4, i < 6 ? "red" : "blue");
  }
}

function createPit(index) {
  const pit = document.createElement("div");
  pit.classList.add("pit");
  pit.dataset.index = index;
  pit.addEventListener("click", () => handlePitClick(index));
  return pit;
}

function addStonesToPit(pit, num, color) {
  pit.innerHTML = "";
  for (let i = 0; i < num; i++) {
    const stone = document.createElement("div");
    stone.classList.add("stone");
    stone.style.backgroundColor = color;
    pit.appendChild(stone);
  }
}

function handlePitClick(index) {
  // בדיקה אם זה התור הנכון
  if ((currentPlayer === 1 && index > 5) || (currentPlayer === 2 && (index < 7 || index === 13))) {
    alert("זה לא התור שלך!");
    return;
  }

  let stones = pits[index].childElementCount;
  if (stones === 0) return;

  pits[index].innerHTML = "";
  let i = index;

  while (stones > 0) {
    i = (i + 1) % 14;

    if ((currentPlayer === 1 && i === 13) || (currentPlayer === 2 && i === 6))
      continue;

    if (i === 6)
      addStonesToPit(store1, store1.childElementCount + 1, "red");
    else if (i === 13)
      addStonesToPit(store2, store2.childElementCount + 1, "blue");
    else
      addStonesToPit(pits[i], pits[i].childElementCount + 1, i < 6 ? "red" : "blue");

    stones--;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  updateTurnDisplay();
  checkGameEnd();
}

function updateTurnDisplay() {
  turnDisplay.textContent = `🎯 עכשיו התור של: ${players[currentPlayer - 1]}`;
  turnDisplay.style.color = currentPlayer === 1 ? "red" : "blue";
}

function checkGameEnd() {
  const row1Empty = pits.slice(0, 6).every(p => p.childElementCount === 0);
  const row2Empty = pits.slice(7, 13).every(p => p.childElementCount === 0);

  if (row1Empty || row2Empty) {
    let total1 = pits.slice(0, 6).reduce((sum, p) => sum + p.childElementCount, 0) + store1.childElementCount;
    let total2 = pits.slice(7, 13).reduce((sum, p) => sum + p.childElementCount, 0) + store2.childElementCount;

    let winner = total1 > total2 ? players[0] : total2 > total1 ? players[1] : "תיקו!";

    turnDisplay.textContent = `🏆 המשחק נגמר! המנצח: ${winner}`;
    turnDisplay.style.color = "green";
  }
}



