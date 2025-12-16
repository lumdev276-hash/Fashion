/* ---------------- SLIDER ---------------- */
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[n].classList.add("active");
}

document.querySelector(".next").onclick = () => {
  index = (index + 1) % slides.length;
  showSlide(index);
};
document.querySelector(".prev").onclick = () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
};

setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 4000);

/* ---------------- FILTER PRODUCTS ---------------- */
const filterBtns = document.querySelectorAll(".cat-card");
const products = document.querySelectorAll(".product-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    let category = btn.dataset.filter;

    products.forEach(product => {
      product.style.display =
        category === "all" || product.dataset.category === category
          ? "block"
          : "none";
    });
  });
});

/* ---------------- CART SYSTEM ---------------- */
let cartCount = document.getElementById("cart-count");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartCount.textContent = cart.length;

document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    let name = btn.parentElement.querySelector("h3").textContent;
    let price = btn.parentElement.querySelector("p").textContent;

    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));

    cartCount.textContent = cart.length;

    alert(name + " added to cart!");
  });
});

/* ---------------- NEWSLETTER ---------------- */
document.querySelector(".sub-btn").onclick = () => {
  let email = document.querySelector(".newsletter input").value;

  if (!email) return alert("Please enter your email!");
  alert("Subscribed successfully!");
};
// تفعيل التفاعل على الأجهزة الصغيرة
const footerSections = document.querySelectorAll('.footer-section');

footerSections.forEach(section => {
  const title = section.querySelector('h3');
  title.addEventListener('click', () => {
    section.classList.toggle('active');
  });
});
