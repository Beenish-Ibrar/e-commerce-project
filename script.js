const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Add to cart button effect
const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    button.innerText = "Added!";
    button.style.background = "green";

    setTimeout(() => {
      button.innerText = "Add to Cart";
      button.style.background = "#111";
    }, 1500);
  });
});