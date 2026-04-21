console.log("JS CONNECTED");
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
        console.log("clicked");
    });
});


/* =========================
   MOBILE MENU TOGGLE
========================= */



/* =========================
   CLOSE MENU WHEN CLICK LINK
========================= */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});


/* =========================
   ACTIVE LINK (MULTI PAGE)
========================= */
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});


/* =========================
   NAVBAR SCROLL EFFECT
========================= */



/* =========================
   WAIT FOR DOM LOAD
========================= */
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       TYPING EFFECT (FIXED ✅)
    ========================= */
    const text = "Mojahidul Islam Ishfat";
    const typingElement = document.getElementById("typing");

    let i = 0;
    let started = false;

    function typeWriter() {
        if (i < text.length) {
            typingElement.innerHTML += text[i];
            i++;
            setTimeout(typeWriter, 80);
        }
    }

    if (typingElement && !started) {
        started = true;
        typeWriter();
    }


    /* =========================
       SCROLL REVEAL
    ========================= */
    const revealElements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach(el => observer.observe(el));


    /* =========================
       NAVBAR SHADOW
    ========================= */
    const navbar = document.querySelector(".navbar");



    /* =========================
       ACTIVE NAV LINK
    ========================= */
    const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        const href = link.getAttribute("href");

        // only # links handle করবে
        if (href.startsWith("#") && href.substring(1) === current) {
            link.classList.add("active");
        }
    });
});


    /* =========================
       SMOOTH SCROLL
    ========================= */
    document.querySelectorAll('.navbar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute("href");

            if (targetId.startsWith("#")) {
                e.preventDefault();

                const target = document.querySelector(targetId);
                const offset = 80;

                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: "smooth"
                });
            }
        });
    });


    /* =========================
       CARD TILT EFFECT
    ========================= */
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = -(y - centerY) / 10;
            const rotateY = (x - centerX) / 10;

            card.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "rotateX(0) rotateY(0) scale(1)";
        });
    });

});

/* =========================
   DOM LOAD
========================= */
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       MOBILE MENU TOGGLE
    ========================= */
    const toggle = document.getElementById("menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (toggle) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }


    /* =========================
       CLOSE MENU ON LINK CLICK
    ========================= */
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });


    /* =========================
       ACTIVE LINK (MULTI PAGE)
    ========================= */
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });


    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */
    


    /* =========================
       SCROLL REVEAL ANIMATION
    ========================= */
    const revealElements = document.querySelectorAll(".about-container, .about-hero");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach(el => observer.observe(el));


    /* =========================
       BUTTON CLICK EFFECT
    ========================= */
    const btn = document.querySelector(".hire-btn");

    if (btn) {
        btn.addEventListener("click", () => {
            btn.innerText = "Contacting...";
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = "Message Sent ✔";
            }, 1500);
        });
    }

});


/* BLOG BUTTON INTERACTION */
document.querySelectorAll(".read-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.innerText = "Loading...";
        
        setTimeout(() => {
            btn.innerText = "Coming Soon 🚀";
        }, 1000);
    });
});



/* CONTACT FORM */
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const btn = form.querySelector(".send-btn");

        if (!btn) return; // 🔥 এই লাইনটা add করো

        btn.innerText = "Sending...";
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = "Message Sent ✔";
        }, 1500);
    });
}


document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("darkToggle");

    if (!toggle) return; // safety

    // load saved mode
    if (localStorage.getItem("mode") === "dark") {
        document.body.classList.add("dark");
        toggle.textContent = "☀️";
    }

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            toggle.textContent = "☀️";
            localStorage.setItem("mode", "dark");
        } else {
            toggle.textContent = "🌙";
            localStorage.setItem("mode", "light");
        }
    });

});

const blogBoxes = document.querySelectorAll(".blog-box");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

blogBoxes.forEach(box => observer.observe(box));
const contactItems = document.querySelectorAll(".contact-left, .contact-form");

if (contactItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    contactItems.forEach(el => observer.observe(el));
}

const transition = document.querySelector(".page-transition");

// when click link
document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // external / # skip
        if (
            href.startsWith("#") ||
            href.startsWith("http") ||
            this.target === "_blank"
        ) return;

        e.preventDefault();

        transition.classList.add("active");

        setTimeout(() => {
            window.location.href = href;
        }, 500);
    });
});


// page load animation (fade out)
window.addEventListener("load", () => {
    transition.classList.remove("active");
});

const aboutImg = document.querySelector(".about-img");

if (aboutImg) {
    aboutImg.addEventListener("mousemove", (e) => {
        const rect = aboutImg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        aboutImg.style.setProperty("--x", x + "%");
        aboutImg.style.setProperty("--y", y + "%");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }
});