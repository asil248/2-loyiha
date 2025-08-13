// singlepage.js

document.addEventListener("DOMContentLoaded", () => {
  const productData = JSON.parse(localStorage.getItem("selectedProduct"));
  const container = document.getElementById("product-detail");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!productData) {
    container.innerHTML = "<p>Mahsulot topilmadi.</p>";
    return;
  }

  const productCard = document.createElement("div");
  productCard.classList.add("card");
  productCard.innerHTML = `
    <img src="${productData.image}" alt="${productData.title}" />
    <div class="card-content">
      <h2>${productData.title}</h2>
      <p><strong>Narxi:</strong> ${productData.price} so'm</p>
      <p>${productData.description}</p>
      ${user ? '<button onclick="orderNow()">Buyurtma berish</button>' : '<p style="color:red">Buyurtma berish uchun <a href="register.html">ro‘yxatdan o‘ting</a></p>'}
    </div>
  `;

  container.appendChild(productCard);

  // Agar foydalanuvchi bo‘lsa, logout tugmasini qo‘shamiz
  if (user) {
    const nav = document.querySelector(".nav-links");
    const logoutLi = document.createElement("li");
    const logoutLink = document.createElement("a");
    logoutLink.href = "#";
    logoutLink.textContent = "Logout";
    logoutLink.onclick = () => {
      localStorage.removeItem("user");
      alert("Hisobdan chiqdingiz.");
      location.href = "index.html";
    };
    logoutLi.appendChild(logoutLink);
    nav.appendChild(logoutLi);
  }
});

function orderNow() {
  const user = JSON.parse(localStorage.getItem("user"));
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  if (!user || !product) return;

  // Buyurtmalar ro‘yxatini olish yoki boshlash
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  // Buyurtmani qo‘shish
  orders.push({
    user: user.email,
    product: product.title,
    price: product.price,
    time: new Date().toLocaleString()
  });

  // Yangi ro‘yxatni saqlash
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Buyurtma qabul qilindi!");
}
