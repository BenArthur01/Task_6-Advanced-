const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.style.display =
        navLinks.style.display === "flex" ? "none" : "flex";
});

// Registering ScrollTrigger animation
gsap.registerPlugin(ScrollTrigger);


/* ===== HERO ANIMATION (Timeline) ===== */
const heroTimeline = gsap.timeline();

heroTimeline
    .from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from("hero-text", {
        y: 30,
        opacity: 0,
        duration: 0.8
    }, "-=0.5")
    .from(".hero-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.6
    }, "-=0.4");


/* ===== FEATURES (Scroll Animation) ===== */
gsap.from(".feature-card", {
    scrollTrigger: {
        trigger: ".features",
        start: "top 80%",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.2
});


/* ===== PRODUCTS (Scroll + Stagger) ===== */
gsap.from(".product-card", {
    scrollTrigger: {
        trigger: ".products",
        start: "top 85%"
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
});


/* ===== HOVER ANIMATIONS ===== */
document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        gsap.to(card, {
            scale: 1.05,
            duration: 0.3
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            scale: 1,
            duration: 0.3
        });
    });
});