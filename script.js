
let player;

function onYouTubeIframeAPIReady() {
  player = new YT.Player("yt-player", {
    height: "0", 
    width: "0",
    videoId: "X7OUf6EOCzY", // 📍 Your YouTube Music
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: "X7OUf6EOCzY"
    }
  });
}


/* ===============================
   BUTTON LOGIC
================================ */
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const container = document.getElementById("container");

let yesScale = 1;
let noScale = 1;

function moveNo(e) {
  if (e) e.preventDefault();

  yesScale += 0.2;
  noScale -= 0.1;
  if (noScale < 0.4) noScale = 0.4;

  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;

  const maxX = container.clientWidth - noBtn.clientWidth - 20;
  const maxY = container.clientHeight - noBtn.clientHeight - 20;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("touchstart", moveNo);
noBtn.addEventListener("mouseover", moveNo);


/* ===============================
   LOVE TEXTS
================================ */
const texts = [
  "បងស្រឡាញ់អូនពីបេះដូង ❤️",
  "អូនជាមនុស្សដែលបងចង់រៀបការជាមួយ 💍",
  "ស្នេហ៍យើងនៅជារៀងរហូត ♾️",
  "បេះដូងបងមានតែអូនម្នាក់ 💖",
  "អូនគឺជាគូស្នេហ៍ជីវិតរបស់បង 💑",
  "អូនជាសុភមង្គលរបស់បង 😊",
  "បងចង់នៅជាមួយអូនគ្រប់ពេល 🤝",
  "ស្នេហ៍បងចំពោះអូនមិនមានថ្ងៃចប់ 💞",
  "អូនគឺជាពិភពលោកទាំងមូលរបស់បង 🌎❤️",
  "បងស្រឡាញ់តែអូនម្នាក់គត់ 😘"
];


/* ===============================
   IMAGE SLIDESHOW
================================ */
const images = [
  "https://i.postimg.cc/MGDkZvcW/image1.jpg",
  "https://i.postimg.cc/rpJ6yKdc/image2.jpg",
  "https://i.postimg.cc/N04hG5yB/image3.jpg",
  "https://i.postimg.cc/rpJ6yKdk/image4.jpg",
  "https://i.postimg.cc/q7LfBztB/image5.jpg",
  "https://i.postimg.cc/MGDkZvcH/image6.jpg"
];

let imgIndex = 0;

function startSlideshow() {
  const img = document.createElement("img");
  img.id = "slideshow";
  img.src = images[0];
  document.body.appendChild(img);

  setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    img.style.opacity = "0";
    setTimeout(() => {
      img.src = images[imgIndex];
      img.style.opacity = "1";
    }, 400);
  }, 3000); // ⏱️ 3 seconds
}


/* ===============================
   FALLING TEXT
================================ */
function dropText() {
  const el = document.createElement("div");
  el.className = "falling-text";
  el.textContent = texts[Math.floor(Math.random() * texts.length)];

  const positions = ["20vw", "50vw", "80vw"];
  el.style.left = positions[Math.floor(Math.random() * positions.length)];
  el.style.transform = "translateX(-50%)";

  const duration = Math.random() * 4 + 7;

  el.animate(
    [
      { transform: "translate(-50%,0)", opacity: 0 },
      { transform: "translate(-50%,30vh)", opacity: 1 },
      { transform: "translate(-50%,100vh)", opacity: 0 }
    ],
    { duration: duration * 1000, easing: "ease-in-out" }
  );

  document.body.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

/* ===============================
   YES CLICK
================================ */
yesBtn.addEventListener("click", () => {
  container.style.display = "none";

  // ▶️ PLAY MUSIC
  if (player && player.playVideo) {
    player.playVideo();
  }

  startSlideshow();
  setInterval(dropText, 900);
});