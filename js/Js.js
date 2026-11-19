const projects = [
    {
        title: "E-Commerce Dashboard",
        year: 2026,
        tech: ["HTML", "CSS", "JavaScript"],
        image: "https://placehold.co/450x300/png?text=E-Commerce+Dashboard",
        description: "A dashboard concept for managing an online store.",
        category: "web",
        featured: true,
        links: {
            github: "https://github.com/your-username/e-commerce-dashboard",
            live: "https://your-username.github.io/e-commerce-dashboard"
        }
    },
    {
        title: "Weather App",
        year: 2025,
        tech: ["HTML", "CSS", "JavaScript"],
        image: "https://placehold.co/450x300/png?text=Weather+App",
        description: "A weather application concept.",
        category: "app",
        featured: false,
        links: {
            github: "https://github.com/your-username/weather-app",
            live: "https://your-username.github.io/weather-app"
        }
    },
    {
        title: "Task Manager",
        year: 2024,
        tech: ["HTML", "CSS", "JavaScript"],
        image: "https://placehold.co/450x300/png?text=Task+Manager",
        description: "A task management application concept.",
        category: "app",
        featured: false,
        links: {
            github: "https://github.com/your-username/task-manager",
            live: "https://your-username.github.io/task-manager"
        }
    }
];

projects.sort((a, b) => a.year - b.year);

const projectsContainer = document.getElementById("projectsContainer");
projectsContainer.innerHTML = projects.map((project) => `
    <div class="project-card" data-category="${project.category}">
        ${project.featured ? '<span class="badge">Featured</span>' : ""}
        <figure>
            <img src="${project.image}" alt="Preview thumbnail for the ${project.title} project" loading="lazy">
            <figcaption>${project.title}</figcaption>
        </figure>
        <p>${project.description}</p>
        <p><strong>Technologies:</strong> ${project.tech.join(", ")}</p>
        <p><a href="${project.links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${project.links.live}" target="_blank" rel="noopener noreferrer">Live Demo</a></p>
    </div>
`).join("");

console.log(projects);
console.log(projects[1].title);

const skills = {
    frontend: ["HTML", "CSS", "JavaScript", "React"],
    backend: ["Node.js", "Express"],
    tools: ["Git", "GitHub"],
    listAll() {
        return [...this.frontend, ...this.backend, ...this.tools];
    }
};

console.log(skills.frontend.length);
skills.backend.push("Python");
console.log(skills.listAll());
console.log(JSON.stringify(skills));

const savedTheme = localStorage.getItem("themePreference");
let isDark = savedTheme === "dark";

 const nav = document.querySelector("nav");
nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.getElementById(link.getAttribute("href").slice(1));
        if (!target) {
            return;
        }

        event.preventDefault();
        target.style.scrollMarginTop = `${nav.offsetHeight}px`;
        target.scrollIntoView({ behavior: "smooth" });
    });
});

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

 function printPortfolio() {
     window.print();
 }

 function printResume() {
     const cleanup = () => document.body.classList.remove("resume-print");
     window.addEventListener("afterprint", cleanup, { once: true });
     document.body.classList.add("resume-print");
     window.print();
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

 let lastFeaturedIndex = -1;

 function showRandomProject() {
     if (projects.length === 0) {
         return;
     }

     let index;
     do {
         index = Math.floor(Math.random() * projects.length);
     } while (projects.length > 1 && index === lastFeaturedIndex);

     lastFeaturedIndex = index;
     const project = projects[index];
     const bannerTitle = document.getElementById("featuredProjectTitle");

     bannerTitle.textContent = project.title;
     console.log("Today's featured project: " + project.title);
 }

 showRandomProject();

 const rawInput = " Ayden Roddy ";

 const trimmedInput = rawInput.trim();
 console.log(trimmedInput);

 const lowercaseInput = trimmedInput.toLowerCase();
 console.log(lowercaseInput);

 const normalizedInput = lowercaseInput.replace(/\d/g, "");
 console.log(normalizedInput);

 function capitalizeWords(input) {
     return input
         .split(" ")
         .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
         .join(" ");
 }

 const isValidInput = /^[A-Za-z ]+$/.test(trimmedInput);
 console.log("Input contains only letters and spaces:", isValidInput);

 if (isValidInput) {
     const capitalizedInput = capitalizeWords(normalizedInput);
     console.log(capitalizedInput);
 }
 
 const lastUpdatedElement = document.getElementById("last-updated");
 const lastUpdated = new Date(document.lastModified);
 const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
 const elapsedSeconds = Math.max(0, Math.floor((Date.now() - lastUpdated.getTime()) / 1000));
 let relativeLabel;

 if (elapsedSeconds < 60) {
     relativeLabel = "just now";
 } else if (elapsedSeconds < 3600) {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 60), "minute");
 } else if (elapsedSeconds < 86400) {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 3600), "hour");
 } else if (elapsedSeconds < 604800) {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 86400), "day");
 } else if (elapsedSeconds < 2629800) {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 604800), "week");
 } else if (elapsedSeconds < 31557600) {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 2629800), "month");
 } else {
     relativeLabel = relativeTime.format(-Math.floor(elapsedSeconds / 31557600), "year");
 }

 lastUpdatedElement.textContent = `Updated ${relativeLabel}`;
 lastUpdatedElement.dateTime = lastUpdated.toISOString();


function showWelcomeMessage() {
    alert("Thanks for exploring my portfolio!");
}

setTimeout(showWelcomeMessage, 5000);

const visitTips = [
    "Explore the project cards to learn about my work.",
    "Use the project filter to browse web and app projects.",
    "Try the theme button to change the page's appearance."
];
let currentTipIndex = 0;
const visitTipElement = document.getElementById("visitTip");

function rotateVisitTip() {
    visitTipElement.textContent = `Tip of the Visit: ${visitTips[currentTipIndex]}`;
    currentTipIndex = (currentTipIndex + 1) % visitTips.length;
}

rotateVisitTip();
setInterval(() => {
    showRandomProject();
    rotateVisitTip();
}, 10000);

countdowntimer("2026-12-31T23:59:59", "countdownTimer");