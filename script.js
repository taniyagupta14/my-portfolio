
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll("#navLinks a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

}


// ========================================
// 2. TYPING ANIMATION
// ========================================

const typingText = document.querySelector("#typingText");

if (typingText) {

    const words = [
        "Web Developer",
        "DevOps Enthusiast",
        "Creative Learner",
        "Tech Explorer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, charIndex);

        let speed = deleting ? 60 : 110;

        if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            speed = 1200;

        } else if (deleting && charIndex === 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}


// ========================================
// 3. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


// ========================================
// 4. SKILLS FILTER
// ========================================

const skillFilters =
    document.querySelectorAll(".skill-filters button");

const skillCards =
    document.querySelectorAll(".skill-card");

skillFilters.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Update active button

        skillFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        // Filter skill cards

        skillCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// ========================================
// 5. PROJECT FILTER
// ========================================

const projectFilters =
    document.querySelectorAll(".project-filters button");

const projectCards =
    document.querySelectorAll(".project-card");

projectFilters.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Update active button

        projectFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        // Filter project cards

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// ========================================
// 6. PROJECT DETAILS POPUP
// ========================================

const projectDialog =
    document.querySelector("#projectDialog");

const dialogClose =
    document.querySelector("#dialogClose");

const dialogType =
    document.querySelector("#dialogType");

const dialogTitle =
    document.querySelector("#dialogTitle");

const dialogDescription =
    document.querySelector("#dialogDescription");

const dialogTags =
    document.querySelector("#dialogTags");

const dialogGithub =
    document.querySelector("#dialogGithub");

const dialogDemo =
    document.querySelector("#dialogDemo");


// Project information

const projectDetails = {


    iam: {

        type: "Full Stack Project",

        title: "Identity and Access Management System",

        description:
            "A web-based Identity and Access Management system developed to manage user authentication, roles and access permissions. It includes login and signup functionality, role-based access control and an admin dashboard. Built as a learning project to explore backend development and user management.",

        tags: [
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "JWT"
        ],

        github:
            "https://github.com/taniyagupta14/IAM-System",

        demo: ""

    },



    amazon: {

        type: "Frontend Project",

        title: "Amazon Clone",

        description:
            "A frontend recreation of an Amazon-style shopping homepage, developed to practise HTML, CSS, layouts and responsive design.",

        tags: [
            "HTML",
            "CSS",
            "Responsive Design"
        ],

        github:
            "https://github.com/taniyagupta14/Amazon_Clone",

        demo: ""

    },


    portfolio: {

        type: "Personal Project",

        title: "Personal Portfolio",

        description:
            "My personal portfolio website showcasing my technical skills, projects, education and learning journey.",

        tags: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        github:
            "https://github.com/taniyagupta14",

        demo: ""

    }

};


// Open project details

document.querySelectorAll(".project-open").forEach(button => {

    button.addEventListener("click", () => {

        const projectKey = button.dataset.project;

        const project = projectDetails[projectKey];

        if (!project || !projectDialog) return;


        dialogType.textContent = project.type;

        dialogTitle.textContent = project.title;

        dialogDescription.textContent =
            project.description;


        // Clear old tags

        dialogTags.innerHTML = "";


        // Add project tags

        project.tags.forEach(tag => {

            const span = document.createElement("span");

            span.textContent = tag;

            dialogTags.appendChild(span);

        });


        // GitHub link

        dialogGithub.href = project.github;


        // Demo link

        if (project.demo) {

            dialogDemo.href = project.demo;

            dialogDemo.style.display = "inline-flex";

        } else {

            dialogDemo.style.display = "none";

        }


        // Open popup

        if (!projectDialog.open) {
            projectDialog.showModal();
        }

    });

});


// Close popup

if (dialogClose && projectDialog) {

    dialogClose.addEventListener("click", () => {

        projectDialog.close();

    });


    // Close when clicking outside the popup

    projectDialog.addEventListener("click", event => {

        if (event.target === projectDialog) {

            projectDialog.close();

        }

    });

}


// ========================================
// 7. CONTACT FORM
// ========================================

// IMPORTANT:
// Contact form is handled directly by FormSubmit.
// Do not add preventDefault() or a submit event listener here.
// This allows the browser to submit the form normally.


// ========================================
// 8. CURRENT YEAR
// ========================================

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


// ========================================
// 9. CURSOR GLOW EFFECT
// ========================================

const cursorGlow =
    document.querySelector(".cursor-glow");

if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches
) {

    document.addEventListener("mousemove", event => {

        cursorGlow.style.left =
            `${event.clientX}px`;

        cursorGlow.style.top =
            `${event.clientY}px`;

    });

}


// ========================================
// 10. ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections =
    document.querySelectorAll("main section[id]");

const navigationLinks =
    document.querySelectorAll("#navLinks a");


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();


// ========================================
// 11. CLOSE MOBILE MENU ON OUTSIDE CLICK
// ========================================

document.addEventListener("click", event => {

    if (!menuToggle || !navLinks) return;

    const clickedInsideMenu =
        navLinks.contains(event.target);

    const clickedToggle =
        menuToggle.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedToggle
    ) {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

