let scr = document.querySelector(".score .total");
let btn = document.querySelector(".my-btn");
let end = document.querySelector(".endscore");
let score = 0;
let ballCount = 0;
let userScoring = true;
let finished = false;

btn.addEventListener("click", () => {
  if (!userScoring) return;
  let m = Math.floor(Math.random() * 6) + 1;
  score = score + m;
  ballCount++;

  if (ballCount == 6) {
    btn.disabled = true;
    btn.style.backgroundColor = "gray";
    end.textContent = `Your Score : ${score}`;
    userScoring = false;
  }

  scr.textContent = `${score}`;
});

//------------------------------------------------------

let comscr = document.querySelector(".comscore .comtotal");
let combtn = document.querySelector(".commy-btn"); //*
let comend = document.querySelector(".comendscore");
let comscore = 0;
let comballCount = 0;

combtn.addEventListener("click", () => {
  if (userScoring) return;
  let m = Math.floor(Math.random() * 6) + 1;
  comscore = comscore + m;
  comballCount++;

  if (comballCount == 6) {
    combtn.disabled = true;
    combtn.style.backgroundColor = "gray";
    comend.textContent = `Computer Score : ${comscore}`;
    finished = true;
    won();
  }

  comscr.textContent = `${comscore}`;
});

setInterval(() => {
  if (!userScoring && comballCount < 6) combtn.click();
}, 400);

let res = document.querySelector(".result");
function won() {
  if (score > comscore) {
    res.textContent = "You won!";
    res.style.backgroundColor = "green";
  } else if (score < comscore) {
    res.textContent = "Computer won!";
    res.style.backgroundColor = "red";
  } else {
    res.textContent = "Match Draw!";
    res.style.backgroundColor = "yellow";
  }
}

function reset() {
  score = 0;
  ballCount = 0;
  userScoring = true;
  finished = false;

  btn.disabled = false;
  combtn.disabled = false;

  res.style.backgroundColor = "";

  comscr.textContent = "0";
  comend.textContent = "";

  comscore = 0;
  comballCount = 0;

  end.textContent = "";
  scr.textContent = "0";
  btn.style.backgroundColor = "rgb(18, 181, 18)";
  combtn.style.backgroundColor = "rgb(18, 181, 18)";
}

let resetbtn = document.querySelector(".reset");
resetbtn.addEventListener("click", () => {
  reset();
});
