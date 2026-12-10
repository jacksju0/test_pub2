const TOTAL_ROUNDS = 3;
const EMOJI = { scissors: "✌️", rock: "✊", paper: "✋" };
const NAME = { scissors: "가위", rock: "바위", paper: "보" };
const BEATS = { scissors: "paper", rock: "scissors", paper: "rock" }; // key가 value를 이긴다

const $ = (id) => document.getElementById(id);
const roundEl = $("round");
const playerScoreEl = $("player-score");
const computerScoreEl = $("computer-score");
const playerHandEl = $("player-hand");
const computerHandEl = $("computer-hand");
const messageEl = $("message");
const choicesEl = $("choices");
const resultEl = $("result");

let round, playerScore, computerScore;

function reset() {
  round = 1;
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerHandEl.textContent = "❔";
  computerHandEl.textContent = "❔";
  messageEl.textContent = "하나를 골라주세요!";
  roundEl.textContent = `1 / ${TOTAL_ROUNDS} 판`;
  resultEl.classList.add("hidden");
  choicesEl.classList.remove("disabled");
}

function play(playerChoice) {
  if (round > TOTAL_ROUNDS) return;

  const keys = Object.keys(EMOJI);
  const computerChoice = keys[Math.floor(Math.random() * keys.length)];
  playerHandEl.textContent = EMOJI[playerChoice];
  computerHandEl.textContent = EMOJI[computerChoice];

  if (playerChoice === computerChoice) {
    messageEl.textContent = "비겼어요! 🤝";
  } else if (BEATS[playerChoice] === computerChoice) {
    playerScore++;
    messageEl.textContent = `${NAME[playerChoice]}가 ${NAME[computerChoice]}를 이겼어요! 🎉`;
  } else {
    computerScore++;
    messageEl.textContent = `${NAME[computerChoice]}에게 졌어요 😢`;
  }
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  if (round === TOTAL_ROUNDS) {
    finish();
  } else {
    round++;
    roundEl.textContent = `${round} / ${TOTAL_ROUNDS} 판`;
  }
}

function finish() {
  round++; // 입력 잠금
  choicesEl.classList.add("disabled");
  roundEl.textContent = "게임 끝!";
  let title;
  if (playerScore > computerScore) title = "🏆 승리!";
  else if (playerScore < computerScore) title = "💀 패배...";
  else title = "🤝 무승부";
  $("result-title").textContent = title;
  $("result-detail").textContent = `최종 스코어  나 ${playerScore} : ${computerScore} 컴퓨터`;
  resultEl.classList.remove("hidden");
}

choicesEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-choice]");
  if (btn) play(btn.dataset.choice);
});
$("restart").addEventListener("click", reset);

reset();
