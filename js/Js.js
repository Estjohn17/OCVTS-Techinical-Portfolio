const savedTheme = localStorage.getItem("themePreference");
let isDark = savedTheme === "dark";

 const nav = document.querySelector("nav");
 const backToTop = document.querySelector("#backToTop");
 const projectCards = document.querySelectorAll(".project-card");
 const projectFilters = {
     all: () => true,
     web: (card) => card.dataset.category === "web",
     app: (card) => card.dataset.category === "app"
 };
 let filterAnimationId = 0;

 function filterProjects(category) {
     const matchesCategory = projectFilters[category];
     if (!matchesCategory) {
         console.error(`Unexpected project category: ${category}`);
         return;
     }

     const animationId = ++filterAnimationId;
     projectCards.forEach((card) => {
         card.style.opacity = "0";
     });

     window.setTimeout(() => {
         if (animationId !== filterAnimationId) {
             return;
         }

         projectCards.forEach((card) => {
             card.style.display = matchesCategory(card) ? "" : "none";
         });

         window.requestAnimationFrame(() => {
             if (animationId === filterAnimationId) {
                 projectCards.forEach((card) => {
                     if (matchesCategory(card)) {
                         card.style.opacity = "1";
                     }
                 });
             }
         });
     }, 180);
 }

 const extraSkills = {
     Frontend: ["JavaScript", "React"],
     Backend: ["Node.js"],
     Tools: ["Git"]
 };
 const skillsList = document.getElementById("skillsList");

 Object.entries(extraSkills).forEach(([category, skills]) => {
     const categoryItem = document.createElement("li");
     const categoryLabel = document.createElement("strong");
     const categorySkills = document.createElement("ul");

     categoryLabel.textContent = category;
     categoryItem.appendChild(categoryLabel);

     skills.forEach((skill) => {
         const skillItem = document.createElement("li");
         skillItem.textContent = skill;
         categorySkills.appendChild(skillItem);
     });

     categoryItem.appendChild(categorySkills);
     skillsList.appendChild(categoryItem);
 });

 function applyTheme() {
     if (isDark) {
         document.body.style.background = "#1e293b";
         document.body.style.color = "#f8fafc";
     } else {
         document.body.style.background = "#f8fafc";
         document.body.style.color = "#1e293b";
     }
 }

 function toggleTheme() {
     isDark = !isDark;
     applyTheme();
     localStorage.setItem("themePreference", isDark ? "dark" : "light");
 }

 if (savedTheme) {
     applyTheme();
 }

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

 document.getElementById("toggle-theme").addEventListener("click", toggleTheme);
 document.getElementById("project-filter").addEventListener("change", (event) => {
     filterProjects(event.target.value);
 });

 backToTop.addEventListener("click", () => {
     window.scrollTo({ top: 0, behavior: "smooth" });
 });