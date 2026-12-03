document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js-enabled");

    const navbar = document.getElementById("mainNavbar");
    const navLinks = Array.from(document.querySelectorAll("#navbarNav .nav-link[href^='#']"));
    const navbarCollapse = document.getElementById("navbarNav");
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    // Collapse mobile drawer when a nav item is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (navbarCollapse && navbarCollapse.classList.contains("show") && window.bootstrap) {
                const instance = window.bootstrap.Collapse.getInstance(navbarCollapse);
                if (instance) {
                    instance.hide();
                }
            }
        });
    });

    // Navbar scroll styling & scroll-spy active link
    const updateActiveNav = () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 24);
        }

        const scrollPosition = window.scrollY + 130;
        let currentId = sections[0]?.id || "home";

        for (const section of sections) {
            if (section.offsetTop <= scrollPosition) {
                currentId = section.id;
            }
        }

        navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", matches);
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selected = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            projectItems.forEach((item) => {
                const matches = selected === "all" || item.dataset.category === selected;
                item.classList.toggle("is-hidden", !matches);
                if (matches) {
                    item.classList.add("is-visible");
                }
            });
        });
    });

    // Intersection Observer for subtle section/card reveal
    const revealTargets = document.querySelectorAll(".reveal-up");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
        );

        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add("is-visible"));
    }

    // One-click copy buttons for emails
    document.querySelectorAll(".copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const text = btn.dataset.copy;
            if (!text) return;

            try {
                await navigator.clipboard.writeText(text);
                const original = btn.textContent;
                btn.textContent = "Copied!";
                setTimeout(() => {
                    btn.textContent = original;
                }, 1800);
            } catch {
                // Fallback if clipboard API is unavailable
                window.prompt("Copy email address:", text);
            }
        });
    });
});
