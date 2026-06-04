const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-menu-line" : "ri-close-line");
    if (isOpen) {
        navLinks.classList.add("close");
        navLinks.addEventListener(
            "animationend",
            (e) => {
                navLinks.classList.remove("open");
                navLinks.classList.remove("close");
            }, { once: true });
    } else {
        navLinks.classList.add("open");
    }
});

navLinks.addEventListener("click", (e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header__container .section__subheader", {
    ...scrollRevealOption,
});
ScrollReveal().reveal(".header__container .section__header", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".header__container .header__desc", {
    ...scrollRevealOption,
    delay: 750,
});
ScrollReveal().reveal(".header__container .scroll__btn", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".header__container .header__socials", {
    ...scrollRevealOption,
    origin: "left",
    delay: 1500,
});
ScrollReveal().reveal(".header__stats .stat", {
    ...scrollRevealOption,
    delay: 1200,
    interval: 200,
});

ScrollReveal().reveal(".about__content-1 .about__image", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".about__container.reverse .about__image", {
    ...scrollRevealOption,
    origin: "left",
});
ScrollReveal().reveal(".about__content-3 .about__image", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".about__content .section__subheader", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".about__content .section__header", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".about__content p", {
    ...scrollRevealOption,
    delay: 1500,
});
ScrollReveal().reveal(".about__content .about__btn", {
    ...scrollRevealOption,
    delay: 2000,
});

ScrollReveal().reveal(".gallery__subheader", {
    ...scrollRevealOption,
});
ScrollReveal().reveal(".gallery__title", {
    ...scrollRevealOption,
    delay: 300,
});
ScrollReveal().reveal(".gallery__item", {
    ...scrollRevealOption,
    delay: 500,
    interval: 200,
});

ScrollReveal().reveal(".cta__content .section__subheader", {
    ...scrollRevealOption,
});
ScrollReveal().reveal(".cta__content .section__header", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".cta__content > p", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".cta__btn", {
    ...scrollRevealOption,
    delay: 1500,
});