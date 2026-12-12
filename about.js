const interests = [
  { name: "Painting", img: "painting.jpeg" },
  { name: "Dancing", img: "dance.jpeg" },
  { name: "Music", img: "music.jpeg" },
  { name: "Novels", img: "novels.jpeg" },
  { name: "Basketball", img: "basketball.jpeg" },
  { name: "Debate", img: "debate.jpeg" }
];
const box = document.getElementById("chips");
for (let i = 0; i < interests.length; i++) {
  const card = document.createElement("div");
  card.className = "interest-card";
  card.style.backgroundImage = "url('" + interests[i].img + "')";
  const label = document.createElement("span");
  label.textContent = interests[i].name;
  card.appendChild(label);
  box.appendChild(card);
}

const page = location.pathname.split("/").pop() || "index.html";
const links = document.querySelectorAll("nav a");
for (let i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") === page) {
    links[i].classList.add("active");
  }
}