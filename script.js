const envelopes = document.querySelectorAll(".envelope");
const messageBox = document.getElementById("messageBox");
envelopes.forEach(button => {
  button.addEventListener("click", () => {
    envelopes.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    messageBox.textContent = button.dataset.message;
  });
});

const notes = [
  "Princess, your effort is real even when you feel unsure. Trust yourself and take the next little step. ♡",
  "Ladubai, you don't have to be perfect. You just have to keep going, gently and bravely. 🌷",
  "Your achievements are proof of your hard work. Don't let one stressful day make you forget them. ✨",
  "Breathe in courage, breathe out worry. You can handle one question at a time. 💗",
  "A result is only one page of your story, princess. There are so many beautiful pages ahead. 🦋",
  "You are allowed to rest, to learn slowly, and to believe in yourself. I'm proud of you. ☁️"
];
let previous = -1;
document.getElementById("boostButton").addEventListener("click", () => {
  let next;
  do { next = Math.floor(Math.random() * notes.length); } while (next === previous);
  previous = next;
  document.getElementById("boostText").textContent = notes[next];
});
