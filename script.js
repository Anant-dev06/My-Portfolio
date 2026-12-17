
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scrollProgress");

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    navLinks.classList.toggle("open", !isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
    );

});


// CLOSE MENU AFTER CLICKING A LINK

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});


// SCROLL PROGRESS AND BACK TO TOP

function handleScroll() {

    const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    scrollProgress.style.width = `${progress}%`;

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 500
    );

}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();


// BACK TO TOP BUTTON

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SCROLL REVEAL ANIMATIONS

const revealTargets = document.querySelectorAll(
    ".section-heading, .about-grid, .stats-grid, .skill-card, .project-card, .journey-grid, .contact-content"
);

revealTargets.forEach((element) => {
    element.classList.add("reveal");
});


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealTargets.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealTargets.forEach((element) => {
        element.classList.add("is-visible");
    });

}


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            navLinks.querySelectorAll("a[href^='#']").forEach((link) => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );

            });

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});


// PLACEHOLDER LIVE PROJECT LINKS

document.querySelectorAll(".demo-link").forEach((link) => {

    link.addEventListener("click", (event) => {

        if (link.getAttribute("href") === "#") {

            event.preventDefault();

            alert("Add your live project URL in index.html.");

        }

    });

});
