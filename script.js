/* =========================================================
   PORTFOLIO PROFESSIONNEL
   MOUSSAVOU MOUSSAVOU ALAIN JUNIOR
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* 1. ÉCRAN DE CHARGEMENT */

    const spinner = document.getElementById("spinner");

    if (spinner) {

        window.setTimeout(function () {

            spinner.classList.remove("show");
            spinner.classList.add("hide");

        }, 350);

    }


    /* 2. BARRE DE NAVIGATION */

    const navbar = document.querySelector(".navbar");

    const backToTop = document.querySelector(".back-to-top");

    function updateScrollElements() {

        const scrolled = window.scrollY > 40;

        if (navbar) {

            navbar.classList.toggle("scrolled", scrolled);

        }

        if (backToTop) {

            backToTop.classList.toggle("show", window.scrollY > 300);

        }

    }

    updateScrollElements();

    window.addEventListener("scroll", updateScrollElements, {
        passive: true
    });


    /* 3. FERMER LE MENU MOBILE */

    document.querySelectorAll(".navbar .nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            const menu = document.getElementById("navbarCollapse");

            if (
                menu &&
                menu.classList.contains("show") &&
                window.bootstrap
            ) {

                const collapse =
                    window.bootstrap.Collapse.getOrCreateInstance(menu);

                collapse.hide();

            }

        });

    });


    /* 4. DÉFILEMENT FLUIDE */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    /* 5. TEXTE ANIMÉ DE L'ACCUEIL */

    const typedOutput =
        document.querySelector(".typed-text-output");

    const typedSource =
        document.querySelector(".typed-text");

    if (typedOutput && typedSource) {

        const words = typedSource.textContent
            .split(",")
            .map(function (word) {

                return word.trim();

            })
            .filter(Boolean);

        if (words.length) {

            let wordIndex = 0;

            let letterIndex = 0;

            let deleting = false;

            function typeLoop() {

                const currentWord = words[wordIndex];

                typedOutput.textContent =
                    currentWord.slice(0, letterIndex);

                if (
                    !deleting &&
                    letterIndex < currentWord.length
                ) {

                    letterIndex++;

                    window.setTimeout(typeLoop, 85);

                } else if (!deleting) {

                    deleting = true;

                    window.setTimeout(typeLoop, 1300);

                } else if (letterIndex > 0) {

                    letterIndex--;

                    window.setTimeout(typeLoop, 40);

                } else {

                    deleting = false;

                    wordIndex =
                        (wordIndex + 1) % words.length;

                    window.setTimeout(typeLoop, 250);

                }

            }

            typeLoop();

        }

    }


    /* 6. ANIMATION DES COMPÉTENCES */

    const progressBars =
        document.querySelectorAll(".progress-bar");

    function animateProgressBars() {

        progressBars.forEach(function (bar) {

            const parent = bar.closest(".skill");

            if (
                !parent ||
                bar.dataset.animated === "true"
            ) return;

            const rect = parent.getBoundingClientRect();

            if (rect.top < window.innerHeight - 50) {

                const value =
                    Number(bar.getAttribute("aria-valuenow")) || 0;

                bar.style.width =
                    Math.min(Math.max(value, 0), 100) + "%";

                bar.dataset.animated = "true";

            }

        });

    }

    animateProgressBars();

    window.addEventListener("scroll", animateProgressBars, {
        passive: true
    });


    /* 7. FILTRAGE DES PROJETS */

    const filters =
        document.querySelectorAll("#portfolio-flters li");

    const projects =
        document.querySelectorAll(".portfolio-item");

    filters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            filters.forEach(function (item) {

                item.classList.remove("active");

            });

            filter.classList.add("active");

            const selector =
                filter.getAttribute("data-filter") || "*";

            projects.forEach(function (project) {

                const visible =
                    selector === "*" || project.matches(selector);

                project.style.display =
                    visible ? "" : "none";

            });

        });

    });


    /* 8. COMPTEURS ANIMÉS */

    const counters =
        document.querySelectorAll('[data-toggle="counter-up"]');

    if ("IntersectionObserver" in window) {

        const counterObserver =
            new IntersectionObserver(function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    const finalValue =
                        Number(element.textContent.trim());

                    if (!Number.isFinite(finalValue)) {

                        observer.unobserve(element);

                        return;

                    }

                    const duration = 1200;

                    const startTime = performance.now();

                    function count(now) {

                        const progress = Math.min(
                            (now - startTime) / duration,
                            1
                        );

                        element.textContent =
                            Math.floor(finalValue * progress).toString();

                        if (progress < 1) {

                            requestAnimationFrame(count);

                        } else {

                            element.textContent =
                                finalValue.toString();

                        }

                    }

                    requestAnimationFrame(count);

                    observer.unobserve(element);

                });

            }, {
                threshold: 0.5
            });

        counters.forEach(function (counter) {

            counterObserver.observe(counter);

        });

    }


    /* 9. BOUTON RETOUR EN HAUT */

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /* 10. ANNÉE AUTOMATIQUE */

    const year = document.getElementById("current-year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});