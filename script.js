// Wait until HTML and images are loaded
window.addEventListener("load", function () {

    // Select project sections and images
    const sections = document.querySelectorAll(".fleftelm");
    const images = document.querySelectorAll(".images img");

    // Check desktop screen size
    const isDesktop = window.innerWidth > 768;

    // Check whether animation libraries are loaded
    if (
        typeof Shery === "undefined" ||
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.warn("Animation libraries are unavailable");
        return;
    }

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // =====================================
    // 1. Navigation menu
    // =====================================

    const menuBtn = document.querySelector("#menuBtn");
    const menuPanel = document.querySelector("#menuPanel");

    if (menuBtn && menuPanel) {

        menuBtn.addEventListener("click", function () {

            menuPanel.hidden = !menuPanel.hidden;

            menuBtn.setAttribute(
                "aria-expanded",
                String(!menuPanel.hidden)
            );
        });

        // Close menu after selecting a link
        menuPanel.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                menuPanel.hidden = true;
                menuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // =====================================
    // 2. Disable heavy effects on mobile
    // =====================================

    if (!isDesktop) {
        return;
    }

// Prevent duplicate initialization
let mouseInitialized = false;

// Initialize mouse effects
function initMouseEffects() {

    // Disable mouse effects on touch devices
    const isDesktop = window.matchMedia(
        "(min-width: 769px) and (pointer: fine) and (hover: hover)"
    ).matches;

    if (!isDesktop || mouseInitialized) {
        return;
    }

    // Wait if animation libraries are not ready
    if (
        typeof Shery === "undefined" ||
        typeof gsap === "undefined"
    ) {
        return;
    }

    mouseInitialized = true;

    // Mouse follower effect
    try {
        Shery.mouseFollower();
    } catch (error) {
        console.warn("Mouse follower error:", error);
    }

    // Magnetic effect
    try {
        Shery.makeMagnet(".magnet");
    } catch (error) {
        console.warn("Magnet error:", error);
    }

    // Video hover effect
    try {
        Shery.hoverWithMediaCircle(".hvr", {
            videos: [
                "./3.mp4",
                "./0.mp4",
                "./2.mp4"
            ]
        });
    } catch (error) {
        console.warn("Video hover error:", error);
    }
}


// Enable continuous video loop
function enableVideoLoop() {

    document.querySelectorAll("video").forEach(function (video) {

        video.loop = true;        // Repeat video continuously
        video.muted = true;       // Allow autoplay without sound
        video.playsInline = true; // Prevent fullscreen on mobile

    });
}

// Apply loop to existing videos
enableVideoLoop();

// Detect new videos dynamically created by Shery.js
const videoObserver = new MutationObserver(enableVideoLoop);

// Watch for newly added video elements
videoObserver.observe(document.body, {
    childList: true,
    subtree: true
});

// Initialize when HTML is ready
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded", initMouseEffects
    );
} else {
    initMouseEffects();
}

// Second attempt after all resources are loaded
window.addEventListener("load", initMouseEffects);

// Check again when screen size changes
window.addEventListener("resize", initMouseEffects);
    // =====================================
    // 5. Validate project images
    // =====================================

    const allImagesLoaded = Array.from(images).every(function (img) {

        return img.complete &&
               img.naturalWidth > 0 &&
               img.naturalHeight > 0;
    });

    // Stop WebGL effect if any image is broken
    if (!images.length || !allImagesLoaded) {

        console.warn("Check your project image paths");

        return;
    }

    // =====================================
    // 6. Shery.js Multiple Image Scroll
    // =====================================

    try {

        Shery.imageEffect(".images", {

            // Required wave/distortion effect
            style: 4,

            // Custom GSAP scroll behavior
            slideStyle: function (setScroll) {

                ScrollTrigger.create({

                    // Featured project text container
                    trigger: "#fleft",

                    // Start from first project
                    start: "top center",

                    // Finish at the beginning of last project
                    endTrigger: ".fleftelm.last",
                    end: "top center",

                    // Smooth scroll synchronization
                    scrub: 1,

                    // Update image according to scroll progress
                    onUpdate: function (self) {

                        const lastIndex = images.length - 1;

                        const progress = self.progress * lastIndex;

                        // Send scroll position to Shery.js
                        setScroll(progress);
                    }
                });
            }
        });

    } catch (error) {

        console.warn("Shery image effect failed:", error);
    }

    // Recalculate scroll positions
    ScrollTrigger.refresh();

});