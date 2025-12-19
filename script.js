let timeLeft = 30;
let timerId;
let currentLetter = "?";
let submitted = false;
let players = [];
let currentPlayerIndex = 0;

function getRandomLetter() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return alphabet[Math.floor(Math.random() * alphabet.length)];
}

function addPlayer() {
  const name = document.getElementById("playerName").value.trim();
  if (name) {
    players.push({ name: name, score: 0 });
    updateLeaderboard();
    document.getElementById("playerName").value = "";
  }
}

function updateLeaderboard() {
  const list = document.getElementById("playersList");
  list.innerHTML = "";
  players.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name}: ${p.score} pts`;
    list.appendChild(li);
  });
}

function startGame() {
  if (players.length === 0) {
    document.getElementById("message").textContent = "Add players first!";
    return;
  }

  // Reset timer
  timeLeft = 30;
  document.getElementById("timer").textContent = "Time: " + timeLeft;
  clearInterval(timerId);
  timerId = setInterval(countdown, 1000);

  // Generate random letter
  currentLetter = getRandomLetter();
  document.getElementById("letter").textContent = "Letter: " + currentLetter;

  submitted = false;
  document.getElementById("message").textContent = 
    `🎮 Current Player: ${players[currentPlayerIndex].name}`;
}

function countdown() {
  if (timeLeft <= 0) {
    clearInterval(timerId);
    document.getElementById("timer").textContent = "⏰ Time's up!";
    if (!submitted) {
      document.getElementById("message").textContent = "Time's up! Submit your answers.";
    }
  } else {
    timeLeft--;
    document.getElementById("timer").textContent = "Time: " + timeLeft;
  }
}

function submitAnswers() {
  if (submitted) {
    document.getElementById("message").textContent = "Already submitted!";
    return;
  }

  let points = 0;
  const inputs = ["name", "place", "animal", "thing"];

  inputs.forEach(id => {
    const value = document.getElementById(id).value.trim();
    if (value && value[0].toUpperCase() === currentLetter) {
      points += 10;
    }
  });

  if (points === 40) {
    points += 20;
    document.getElementById("message").textContent = "🎉 Bonus! All correct!";
    clearInterval(timerId);
    document.getElementById("timer").textContent = "✅ Round Completed!";
  } else {
    document.getElementById("message").textContent = `You scored ${points} points.`;
  }

  players[currentPlayerIndex].score += points;
  updateLeaderboard();

  submitted = true;
}

function nextRound() {
  clearInterval(timerId);
  document.getElementById("timer").textContent = "Time: 30";
  document.getElementById("letter").textContent = "Letter: ?";
  document.getElementById("message").textContent = "";

  document.getElementById("name").value = "";
  document.getElementById("place").value = "";
  document.getElementById("animal").value = "";
  document.getElementById("thing").value = "";

  submitted = false;

  // Switch to next player
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  document.getElementById("message").textContent = 
    `Next Player: ${players[currentPlayerIndex].name}`;
}