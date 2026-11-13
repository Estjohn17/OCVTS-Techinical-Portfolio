 const nav = document.querySelector("nav");
 const backToTop = document.querySelector("#backToTop");

 function getCurrentYear() {
     return new Date().getFullYear();
 }

 const yearElement = document.getElementById('year');
 if (yearElement) {
     yearElement.textContent = getCurrentYear();
 }

 function updateScrollControls() {
     const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
     const scrollProgress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

     nav.classList.toggle("nav-scrolled", window.scrollY > 20);
     backToTop.classList.toggle("visible", window.scrollY > 300);
     backToTop.style.setProperty("--scroll-progress", `${scrollProgress}%`);
 }

 window.addEventListener("scroll", updateScrollControls, { passive: true });
 updateScrollControls();

 backToTop.addEventListener("click", () => {
     window.scrollTo({ top: 0, behavior: "smooth" });
 });