const audio = document.getElementById("audio");
const lyricBox = document.getElementById("lyric");
const overlay = document.getElementById("overlay");

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const popupText = document.getElementById("popupText");

const dedicateInput = document.getElementById("dedicateInput");

/* =====================
   DEDICATE NAME
===================== */
let dedicateName = localStorage.getItem("dedicate") || "";

if (dedicateInput) {
  dedicateInput.value = dedicateName;
  dedicateInput.addEventListener("input", e => {
    dedicateName = e.target.value;
    localStorage.setItem("dedicate", dedicateName);
  });
}

/*
start  = detik mulai baris
end    = detik baris selesai
image  = optional (inline image)
imagePos = top | bottom | left | right
*/
const lyrics = [
  { start: 0, end: 3, text: "Everywhere that I go" },
  { start: 3.1, 
    end: 6, 
    text: "Everywhere that I be",
    image: "ibe.png",
    imagePos: "right"
  },
  {
    start: 6.1,
    end: 10,
    text: "If you were not surrounding me",
    image: "catalone.jpeg",
    imagePos: "right"
  },
  { start: 10.1, end: 15, text: "With your energy" },
  {
    start: 15.1,
    end: 18,
    text: "I don't wanna be there",
    image: "idontwanna.png",
    imagePos: "bottom"
  },
  { start: 18.1, end: 21, text: "Don't wanna be anywhere" },
  { start: 21.1, end: 25, text: "Any place that I can't feel you",
    image: "fork.jpeg",
    imagePos: "top"
   },
  {
    start: 25.1,
    end: 28,
    text: "I just wanna be near you",
    image: "near.jpeg",
    imagePos: "top"
  },

  { start: 30, end: 32.8, text: "And yes, I'm a mess but I'm blessed",
    image: "mess.jpeg",
    imagePos: "right"
   },
  {
    start: 32.8,
    end: 36,
    text: () =>
      `To be stuck with you${dedicateName ? ", " + dedicateName : ""}`
  },
  { start: 36.1, end: 40, text: "Sometimes it gets unhealthy",
    image: "unhealthy.jpeg",
    imagePos: "bottom"
   },
  { start: 40.1, end: 43, text: "We can't be by ourselves, we" },
  { start: 43.1, end: 46, text: "Will always need each other",
    image: "each.jpeg",
    imagePos: "top"
   },
  { start: 46.1, end: 48, text: "Yes, I'm a mess but I'm blessed",
    image: "image.png",
    imagePos: "bottom"
   },
  { start: 48.1, end: 51, text: "To be stuck with you",
    image: "you.jpeg",
    imagePos: "top"
   },
  { start: 51.1, end: 55, text: "I just want you to know that" },
  { start: 55.1, end: 59, text: "If I could, I swear I'd go back" },
  { start: 59.1, end: 65, text: "Make everything all better",
    image: "us.png",
    imagePos: "bottom"
   },
  { start: 65.1, end: 70, text: "I wuffyu beerry muhh dut" }
];

/* =====================
   POPUPS
===================== */
const popups = [
  {
    start: 34.8,
    end: 36,
    image: "higo.jpeg",
    text: "Higo <3"
  }
];

let currentIndex = -1;
let activePopup = null;

/* =====================
   RENDER LYRIC
===================== */
function renderLine(line) {
  lyricBox.innerHTML = "";
  lyricBox.style.opacity = 0;

  const wrap = document.createElement("div");
  wrap.className = "lyric-wrap";

  const textBox = document.createElement("div");

  const content =
    typeof line.text === "function" ? line.text() : line.text;

  content.split(" ").forEach(word => {
    const span = document.createElement("span");
    span.textContent = word + " ";
    span.className = "word";
    textBox.appendChild(span);
  });

  let img = null;
  if (line.image) {
    img = document.createElement("img");
    img.src = line.image;
    img.className = "lyric-img";
  }

  switch (line.imagePos) {
    case "top":
      wrap.classList.add("column");
      if (img) wrap.appendChild(img);
      wrap.appendChild(textBox);
      break;
    case "bottom":
      wrap.classList.add("column");
      wrap.appendChild(textBox);
      if (img) wrap.appendChild(img);
      break;
    case "left":
      if (img) wrap.appendChild(img);
      wrap.appendChild(textBox);
      break;
    case "right":
      wrap.appendChild(textBox);
      if (img) wrap.appendChild(img);
      break;
    default:
      wrap.appendChild(textBox);
  }

  lyricBox.appendChild(wrap);

  requestAnimationFrame(() => {
    lyricBox.style.opacity = 1;
  });
}

/* =====================
   AUDIO UPDATE
===================== */
audio.addEventListener("timeupdate", () => {
  const time = audio.currentTime;

  lyrics.forEach((line, index) => {
    if (time >= line.start && time <= line.end) {
      if (currentIndex !== index) {
        currentIndex = index;
        renderLine(line);
      }

      const words = document.querySelectorAll(".word");
      const progress = (time - line.start) / (line.end - line.start);
      const activeCount = Math.floor(progress * words.length);

      words.forEach((w, i) => {
        w.classList.toggle("active", i <= activeCount);
      });
    }
  });

  /* popup logic */
  let found = null;
  popups.forEach(p => {
    if (time >= p.start && time <= p.end) found = p;
  });

  if (found && activePopup !== found) {
    popupImg.src = found.image;
    popupText.textContent = found.text;
    popup.classList.add("show");
    activePopup = found;
  }

  if (!found && activePopup) {
    popup.classList.remove("show");
    activePopup = null;
  }
});

/* =====================
   START
===================== */
overlay.addEventListener("click", () => {
  overlay.style.display = "none";
  audio.play();
});

/* =====================
   INTERACTIONS
===================== */

// floating heart
document.addEventListener("click", e => {
  const heart = document.createElement("div");
  heart.textContent = "❤️";
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.pointerEvents = "none";
  heart.style.animation = "floatUp 1.5s ease-out forwards";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1500);
});

// hug mode
document.addEventListener("mousedown", () => {
  document.body.classList.add("hug");
});
document.addEventListener("mouseup", () => {
  document.body.classList.remove("hug");
});

// easter egg
let taps = 0;

document.addEventListener("click", (e) => {
  if (e.target.tagName === "INPUT") return;

  taps++;

  if (taps === 5) {
    alert("oh why are you touching me hun? 🤨");
    taps = 0; 
  }
    spawnHeart(e.clientX, e.clientY);
});




