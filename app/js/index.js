const startBtn = document.getElementById("start-btn");
const homeBtn = document.getElementById("home-btn");

startBtn.addEventListener("click", () => {
  const p1 = document.getElementById("player1-name").value.trim();
  const p2 = document.getElementById("player2-name").value.trim();

  if (!p1 || !p2) {
    alert("אנא מלאו את שמות שני השחקנים לפני שמתחילים 🎯");
    return;
  }

  // שמירת שמות השחקנים
  localStorage.setItem("player1", p1);
  localStorage.setItem("player2", p2);

  // מעבר לדף המשחק
  window.location.href = "game.html";
});

homeBtn.addEventListener("click", () => {
  window.location.href = "welcome.html"; // מעבר למסך פתיחה או עמוד הבית
});
