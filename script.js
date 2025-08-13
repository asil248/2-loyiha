// script.js

document.addEventListener("DOMContentLoaded", () => {
  const cardsContainer = document.getElementById("cards");
  
  if (window.products) {
    window.products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.setAttribute("data-aos", "zoom-in");
      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <div class="card-content">
          <h3>${product.title}</h3>
          <p>${product.price} so'm</p>
        </div>
      `;

      card.addEventListener("click", () => {
        localStorage.setItem("selectedProduct", JSON.stringify(product));
        window.location.href = "singlepage.html";
      });

      cardsContainer.appendChild(card);
    });
  }

  // Check if user is logged in
  if (localStorage.getItem("user")) {
    document.getElementById("orderBtn").style.display = "inline";
  }
});
const getStars = (rating) => {
  const full = '★'.repeat(Math.floor(rating));
  const half = rating % 1 >= 0.5 ? '½' : '';
  const empty = '☆'.repeat(5 - Math.ceil(rating));
  return full + half + empty;
};

  card.innerHTML = `
  <img src="${product.image}" alt="${product.title}" />
  <div class="card-content">
    <h3>${product.title}</h3>
    <div class="stars">${getStars(product.rating)}</div>
    <p>${product.price} so'm</p>
    ${user ? `<button onclick="event.stopPropagation(); viewProduct(${product.id})">Buyurtma berish</button>` : ""}
  </div>
`;

function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const updateCounter = () => {
      const increment = Math.max(1, Math.floor(target / 100));
      if (count < target) {
        count += increment;
        counter.innerText = count > target ? target : count;
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
}

// Bu funksiya ekranda ko‘ringan payt ishga tushadi
let started = false;
window.addEventListener("scroll", () => {
  const achievementsSection = document.querySelector("#achievements");
  const position = achievementsSection.getBoundingClientRect().top;
  if (position < window.innerHeight && !started) {
    animateCounters();
    started = true;
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // ... boshqa kodlaring bo‘lsa ...
  
  let started = false;
  window.addEventListener("scroll", () => {
    const achievementsSection = document.querySelector("#achievements");
    if (!achievementsSection) return;

    const position = achievementsSection.getBoundingClientRect().top;
    if (position < window.innerHeight && !started) {
      animateCounters();
      started = true;
    }
  });

  function animateCounters() {
    const counters = document.querySelectorAll(".counter");
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      let count = 0;

      const updateCounter = () => {
        const increment = Math.max(1, Math.floor(target / 100));
        if (count < target) {
          count += increment;
          counter.innerText = count > target ? target : count;
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      };

      updateCounter();
    });
  }
});
