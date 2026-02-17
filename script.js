document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Particle System ---
    const createParticles = (containerId, count) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        for (let i = 0; i < count; i++) {
            const leaf = document.createElement('div');
            leaf.classList.add('particle-leaf');

            // Create SVG Leaf
            leaf.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1 C6 6 2 15 12 23 L12 1 Z" fill="#6B8E23" />
                    <path d="M12 1 C18 6 22 15 12 23 L12 1 Z" fill="#9ACD32" />
                </svg>
            `;

            // Random styles
            const size = Math.random() * 60 + 30; // Bigger for leaves
            leaf.style.width = `${size}px`;
            leaf.style.height = `${size}px`;
            leaf.style.position = 'absolute';
            // Start above the container
            leaf.style.top = `${Math.random() * -20}%`;
            leaf.style.left = `${Math.random() * 100}%`;
            leaf.style.pointerEvents = 'none';

            container.appendChild(leaf);

            // 1. Falling Animation (Vertical)
            const fallDuration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;

            gsap.to(leaf, {
                y: "110vh",
                duration: fallDuration,
                ease: "none",
                repeat: -1,
                delay: delay
            });

            // 2. Swaying Animation (Horizontal)
            const swayDuration = Math.random() * 3 + 2;
            const swayAmount = Math.random() * 30 + 20;
            const startX = (Math.random() - 0.5) * 50;

            gsap.set(leaf, { x: startX });

            gsap.to(leaf, {
                x: `+=${swayAmount}`,
                duration: swayDuration,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: Math.random()
            });

            // 3. Tumbling Animation (3D Rotation)
            // Use multiples of 360 for seamless loops
            const rotationZ = (Math.random() > 0.5 ? 360 : -360) * (Math.floor(Math.random() * 2) + 1);
            const rotationX = (Math.random() > 0.5 ? 360 : -360);
            const rotationY = (Math.random() > 0.5 ? 360 : -360);

            gsap.to(leaf, {
                rotation: rotationZ,
                rotationX: rotationX,
                rotationY: rotationY,
                duration: Math.random() * 15 + 10, // Slower rotation
                repeat: -1,
                ease: "none",
                delay: delay
            });
        }
    };

    createParticles('particles-seed', 30);

    // --- Hero Animation (Seed) ---
    const heroTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    // Seed animation removed

    heroTl.to(".hero-title", {
        y: -50,
        opacity: 0
    }, 0);

    // --- Hero Background Parallax ---
    gsap.to(".hero-bg-floating", {
        y: "20%", // Move down slightly as we scroll
        scale: 1.1, // Slight zoom
        opacity: 0, // Fade out as we scroll down
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // --- Growth Animation ---
    // Animate the main stem drawing
    const growthPath = document.querySelector(".stem-path");

    if (growthPath) {
        // Calculate the length for proper drawing effect
        // Fallback to 2000 if calculation fails (rare but possible in some contexts)
        const length = growthPath.getTotalLength ? growthPath.getTotalLength() : 2000;

        // Initial setup for the draw animation
        gsap.set(growthPath, {
            strokeDasharray: length,
            strokeDashoffset: length
        });

        gsap.to(growthPath, {
            strokeDashoffset: 0,
            duration: 1.5,
            scrollTrigger: {
                trigger: ".growth-section",
                start: "top 60%",
                end: "bottom 80%",
                scrub: 1
            }
        });
    }

    // Animate Leaves Growing
    const leaves = gsap.utils.toArray(".leaf-group");
    leaves.forEach((leaf) => {
        // We target the inner paths to scale them without affecting the parent group's position/rotation
        const innerPaths = leaf.querySelectorAll("path");

        // Growth pop-in
        gsap.fromTo(innerPaths,
            { scale: 0, transformOrigin: "0% 0%" }, // Scale from the connection point
            {
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: leaf,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Continuous Sway (Wind effect)
        // We animate the rotation of the group itself, using relative values ("+=")
        // Using a timeline to randomize the sway
        gsap.to(leaf, {
            rotation: "+=5",
            duration: 2 + Math.random(),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random()
        });
    });

    // Growth Stages Cards Reveal
    const stages = gsap.utils.toArray(".growth-card");
    stages.forEach((stage, i) => {
        gsap.fromTo(stage,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: i * 0.1, // Stagger effect
                scrollTrigger: {
                    trigger: ".growth-grid",
                    start: "top 75%",
                }
            }
        );
    });



    // --- Delivery Animation ---
    // Simple route simulation
    const routePath = document.querySelector(".route-path");
    if (routePath) {
        gsap.from(routePath, {
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
            scrollTrigger: {
                trigger: ".delivery-section",
                start: "top center",
                end: "center center",
                scrub: 2
            }
        });
    }

    // --- Admin Mock Button ---
    const adminLink = document.querySelector(".admin-link");
    if (adminLink) {
        adminLink.addEventListener("mouseenter", () => {
            // tooltip
        });
    }
});
