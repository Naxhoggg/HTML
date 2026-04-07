const dogs = [
  {
    name: "Luna",
    age: 3,
    distanceKm: 1.2,
    bio: "Amante de parques, pelotas de tenis y siestas al sol.",
    tags: ["Energética", "Mediana", "Amigable"],
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rocky",
    age: 5,
    distanceKm: 2.8,
    bio: "Le encantan los snacks de zanahoria y correr junto a la bici.",
    tags: ["Deportista", "Grande", "Leal"],
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Nina",
    age: 2,
    distanceKm: 0.9,
    bio: "Experta en trucos, siempre lista para nuevas aventuras.",
    tags: ["Juguetona", "Pequeña", "Lista"],
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Bruno",
    age: 4,
    distanceKm: 3.6,
    bio: "Tierno guardián de barrio con corazón gigante.",
    tags: ["Tranquilo", "Protector", "Cariñoso"],
    image: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1000&q=80",
  },
];

let currentIndex = 0;
const stats = { likes: 0, superLikes: 0, skips: 0 };

const dogImage = document.querySelector("#dog-image");
const dogName = document.querySelector("#dog-name");
const dogBio = document.querySelector("#dog-bio");
const dogTags = document.querySelector("#dog-tags");
const distanceBadge = document.querySelector("#distance-badge");

const likesCount = document.querySelector("#likes-count");
const superCount = document.querySelector("#super-count");
const skipCount = document.querySelector("#skip-count");

const modal = document.querySelector("#match-modal");
const matchText = document.querySelector("#match-text");

function renderDog() {
  const dog = dogs[currentIndex % dogs.length];
  dogImage.src = dog.image;
  dogImage.alt = `${dog.name}, ${dog.age} años`;
  dogName.textContent = `${dog.name}, ${dog.age}`;
  dogBio.textContent = dog.bio;
  distanceBadge.textContent = `${dog.distanceKm} km`;

  dogTags.innerHTML = "";
  dog.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    dogTags.append(item);
  });
}

function renderStats() {
  likesCount.textContent = stats.likes;
  superCount.textContent = stats.superLikes;
  skipCount.textContent = stats.skips;
}

function nextDog() {
  currentIndex += 1;
  renderDog();
}

function maybeMatch(type) {
  const chance = Math.random();
  if (chance < (type === "super" ? 0.65 : 0.35)) {
    const currentDog = dogs[currentIndex % dogs.length];
    matchText.textContent = `${currentDog.name} también quiere una cita de paseo contigo.`;
    modal.showModal();
  }
}

document.querySelector("#btn-like").addEventListener("click", () => {
  stats.likes += 1;
  renderStats();
  maybeMatch("like");
  nextDog();
});

document.querySelector("#btn-super").addEventListener("click", () => {
  stats.superLikes += 1;
  renderStats();
  maybeMatch("super");
  nextDog();
});

document.querySelector("#btn-nope").addEventListener("click", () => {
  stats.skips += 1;
  renderStats();
  nextDog();
});

document.querySelector("#close-modal").addEventListener("click", () => {
  modal.close();
});

renderDog();
renderStats();
