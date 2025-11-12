const drumSounds = {
  w: "crash.mp3",
  a: "kick-bass.mp3",
  s: "snare.mp3",
  d: "tom-1.mp3",
  j: "tom-2.mp3",
  k: "tom-3.mp3",
  l: "tom-4.mp3"
};

// Play sound when clicked
document.querySelectorAll(".drum").forEach(drum => {
  drum.addEventListener("click", () => {
    const key = drum.dataset.key;
    playSound(key);
    buttonAnimation(key);
  });
});

// Play sound when key pressed
document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if (drumSounds[key]) {
    playSound(key);
    buttonAnimation(key);
  }
});

function playSound(key) {
  const audio = new Audio(drumSounds[key]);
  audio.play();
}

function buttonAnimation(key) {
  const activeButton = document.querySelector(`.drum[data-key="${key}"]`);
  if (activeButton) {
    activeButton.classList.add("active");
    setTimeout(() => {
      activeButton.classList.remove("active");
    }, 100);
  }
}
