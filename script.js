let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);

  if (!guess) {
    document.querySelector(".message").textContent = "من فضلك اكتب رقماً!";
  } else if (guess === secretNumber) {
    document.querySelector(".message").textContent = "إجابة صحيحة!";

    document.querySelector("body").style.backgroundColor = "#60b347";

    document.querySelector(".number").style.width = "20rem";
    document.querySelector(".number").textContent = secretNumber;
  } else if (guess !== secretNumber) {
    if (score > 1) {
      let message =
        guess > secretNumber ? "الرقم كبير !" : "الرقم صغير !";
      document.querySelector(".message").textContent = message;

      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "لقد خسرت اللعبة!";
      document.querySelector(".score").textContent = 0;
      document.querySelector("body").style.backgroundColor = "#b91c1c";
    }
  }
});
