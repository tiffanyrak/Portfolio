/* music notes cursor */

const page = document.querySelector("body");

function createNote(event) {

  if (Math.random() > 0.5) return;

  const note = document.createElement("span");

  const symbols = ["♪", "♫", "♬", "♩"];

  note.textContent = symbols[Math.floor(Math.random() * 4)];

  note.className = "note";

  note.style.left = event.clientX + "px";
  note.style.top = event.clientY + "px";

  page.appendChild(note);

  setTimeout(function() {
    note.remove();
  }, 1500);

}

page.addEventListener("mousemove", createNote);



/* play music */
const audio = document.querySelector("audio");
const vinyl = document.querySelector(".vinyl");

if (vinyl && audio) {

  vinyl.addEventListener("click", function() {

    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }

  });

}