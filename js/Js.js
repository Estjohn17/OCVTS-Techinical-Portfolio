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

const projectsPerBatch = 3;
const projectsContainer = document.getElementById("projectsContainer");
const loadMoreProjectsButton = document.getElementById("loadMoreProjects");
const projectFilters = {
    all: () => true,
    web: (card) => card.dataset.category === "web",
    app: (card) => card.dataset.category === "app"
};
let visibleProjectCount = projectsPerBatch;
let activeProjectFilter = "all";

function createProjectCard(project, index) {
    const card = document.createElement("div");
    card.className = "project-card";
    card.dataset.category = project.category;
    card.dataset.index = String(index);
    card.draggable = true;

    if (project.featured) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "Featured";
        card.appendChild(badge);
    }

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Preview thumbnail for the ${project.title} project`;
    image.loading = "lazy";

    const title = document.createElement("figcaption");
    title.textContent = project.title;
    figure.append(image, title);
    card.appendChild(figure);

    const description = document.createElement("p");
    description.textContent = project.description;
    card.appendChild(description);

    const technologies = document.createElement("p");
    const technologiesLabel = document.createElement("strong");
    technologiesLabel.textContent = "Technologies:";
    technologies.append(technologiesLabel, ` ${project.tech.join(", ")}`);
    card.appendChild(technologies);

    const links = document.createElement("p");
    const githubLink = document.createElement("a");
    githubLink.href = project.links.github;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubLink.textContent = "GitHub";

    const liveLink = document.createElement("a");
    liveLink.href = project.links.live;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.textContent = "Live Demo";

    links.append(githubLink, document.createTextNode(" "), liveLink);
    card.appendChild(links);

    card.addEventListener("dragstart", (event) => {
        if (!event.dataTransfer) {
            return;
        }

        event.dataTransfer.setData("text/plain", card.dataset.index);
        event.dataTransfer.effectAllowed = "move";
        card.classList.add("is-dragging");
    });

    card.addEventListener("dragover", (event) => {
        event.preventDefault();
        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = "move";
        }
    });

    card.addEventListener("drop", (event) => {
        event.preventDefault();
        if (!event.dataTransfer) {
            return;
        }

        const sourceIndexValue = event.dataTransfer.getData("text/plain");
        const sourceIndex = Number(sourceIndexValue);
        const targetIndex = Number(card.dataset.index);
        if (!sourceIndexValue || !Number.isInteger(sourceIndex) || sourceIndex === targetIndex) {
            return;
        }

        const [movedProject] = projects.splice(sourceIndex, 1);
        projects.splice(targetIndex, 0, movedProject);
        renderProjects();
    });

    card.addEventListener("dragend", () => {
        card.classList.remove("is-dragging");
    });

    return card;
}

function renderProjects() {
    projectsContainer.innerHTML = "";
    projects.slice(0, visibleProjectCount).forEach((project, index) => {
        const card = createProjectCard(project, index);
        card.style.display = projectFilters[activeProjectFilter](card) ? "" : "none";
        projectsContainer.appendChild(card);
    });

    loadMoreProjectsButton.disabled = visibleProjectCount >= projects.length;
}

renderProjects();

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
 const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
 const navSections = navLinks
     .map((link) => ({
         link,
         section: document.getElementById(link.getAttribute("href").slice(1))
     }))
     .filter(({ section }) => section);

navLinks.forEach((link) => {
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

function setActiveNavLink(activeLink) {
    navLinks.forEach((link) => link.classList.remove("active"));
    if (!activeLink) {
        nav.classList.remove("has-active-link");
        return;
    }

    activeLink.classList.add("active");
    const navBounds = nav.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    nav.style.setProperty("--nav-indicator-left", `${linkBounds.left - navBounds.left}px`);
    nav.style.setProperty("--nav-indicator-top", `${linkBounds.bottom - navBounds.top}px`);
    nav.style.setProperty("--nav-indicator-width", `${linkBounds.width}px`);
    nav.classList.add("has-active-link");
}

const navSectionObserver = new IntersectionObserver((entries) => {
    const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];
    if (!visibleSection) {
        return;
    }

    const activeSectionLink = navSections.find(({ section }) => section === visibleSection.target);
    if (activeSectionLink) {
        setActiveNavLink(activeSectionLink.link);
    }
}, {
    rootMargin: "-100px 0px -100px 0px",
    threshold: 0
});

navSections.forEach(({ section }) => navSectionObserver.observe(section));

window.addEventListener("resize", () => {
    const activeLink = navLinks.find((link) => link.classList.contains("active"));
    if (activeLink) {
        setActiveNavLink(activeLink);
    }
});

 const backToTop = document.querySelector("#backToTop");
 let filterAnimationId = 0;
 const getProjectCards = () => projectsContainer.querySelectorAll(".project-card");

 function filterProjects(category) {
     const matchesCategory = projectFilters[category];
     if (!matchesCategory) {
         console.error(`Unexpected project category: ${category}`);
         return;
     }

     activeProjectFilter = category;
     const animationId = ++filterAnimationId;
     getProjectCards().forEach((card) => {
         card.style.opacity = "0";
     });

     window.setTimeout(() => {
         if (animationId !== filterAnimationId) {
             return;
         }

         getProjectCards().forEach((card) => {
             card.style.display = matchesCategory(card) ? "" : "none";
         });

         window.requestAnimationFrame(() => {
             if (animationId === filterAnimationId) {
                 getProjectCards().forEach((card) => {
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
 loadMoreProjectsButton.addEventListener("click", () => {
     visibleProjectCount = Math.min(visibleProjectCount + projectsPerBatch, projects.length);
     renderProjects();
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