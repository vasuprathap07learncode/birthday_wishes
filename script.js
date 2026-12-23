// =========================================================
// Happy Birthday, Dhachu! — Make a Wish surprise + confetti
// =========================================================

// Find the elements we need on the page
const wishButton = document.getElementById("wish-button");
const surpriseMessage = document.getElementById("surprise-message");
const confettiContainer = document.getElementById("confetti-container");

// Does the visitor prefer less motion? (operating-system setting)
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Confetti colours: pink, lavender, purple, gold and white
const confettiColours = ["#f7b6cf", "#e0457b", "#c9a7e8", "#7b3fb0", "#d4a437", "#f6e3a8", "#ffffff"];

// Stops repeated clicks from piling up animations
let isCelebrating = false;

// The surprise text that appears (and that screen readers announce)
const surpriseLines = [
  { text: "Your wish has been sent to the stars!", className: "surprise-title", emoji: "🎉" },
  { text: "Dhachu, may every dream you hold close come true this year and always." },
  { text: "You are our pride, our joy and our biggest blessing. Have the happiest 17th birthday!" }
];

// Show the surprise message inside the aria-live region
function showSurprise() {
  // Build the message box
  const box = document.createElement("div");
  box.className = "surprise-box";

  surpriseLines.forEach(function (line) {
    const p = document.createElement("p");
    p.textContent = line.text;
    if (line.emoji) {
      // Decorative emoji on both sides, hidden from screen readers
      const before = document.createElement("span");
      before.setAttribute("aria-hidden", "true");
      before.textContent = line.emoji + " ";
      const after = before.cloneNode(true);
      after.textContent = " " + line.emoji;
      p.prepend(before);
      p.append(after);
    }
    if (line.className) {
      p.className = line.className;
    }
    box.appendChild(p);
  });

  // Empty the live region first, then add the message a moment later,
  // so NVDA reliably notices the change and reads it out.
  surpriseMessage.textContent = "";
  setTimeout(function () {
    surpriseMessage.appendChild(box);
  }, 100);
}

// Create a burst of colourful confetti pieces
function launchConfetti() {
  const pieceCount = window.innerWidth < 600 ? 70 : 120; // fewer on phones
  let longestFall = 0;

  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece" + (Math.random() < 0.35 ? " round" : "");

    const duration = 2.5 + Math.random() * 2;   // seconds
    const delay = Math.random() * 0.8;          // seconds
    longestFall = Math.max(longestFall, duration + delay);

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = confettiColours[Math.floor(Math.random() * confettiColours.length)];
    piece.style.animationDuration = duration + "s";
    piece.style.animationDelay = delay + "s";
    piece.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");
    piece.style.setProperty("--spin", (Math.random() * 720 + 360) + "deg");

    confettiContainer.appendChild(piece);
  }

  // Tidy up: remove the confetti and allow another celebration
  setTimeout(function () {
    confettiContainer.innerHTML = "";
    isCelebrating = false;
  }, longestFall * 1000 + 200);
}

// What happens when the button is pressed.
// A <button> fires "click" for mouse, phone taps, Enter and Space,
// so this one listener covers every way of activating it.
wishButton.addEventListener("click", function () {
  if (isCelebrating) {
    return; // a celebration is already running
  }
  isCelebrating = true;

  showSurprise();

  if (reducedMotion.matches) {
    // No confetti or movement: just the message
    setTimeout(function () {
      isCelebrating = false;
    }, 1000);
  } else {
    launchConfetti();
  }
});
