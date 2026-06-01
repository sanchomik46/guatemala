const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.style.opacity = window.scrollY > 40 ? "0.96" : "1";
});
