let input = document.querySelector("input");
let toggleIcon = document.querySelector(".menu-toggle i");
let ul = document.querySelector(".nav-links");
let searchIcon = document.querySelector(".search-box i");
let anchors = document.querySelectorAll(".nav-links a");
let searchBox = document.querySelector(".search-box")
let save;
let recover;

searchIcon.addEventListener("click", () => {
    input.classList.toggle("searchInput");
    input.value = ""
});


toggleIcon.addEventListener("click", (e) => {


    ul.classList.toggle("nav-links-toggle");

    if (toggleIcon.classList.contains("fa-bars")) {
        toggleIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        toggleIcon.classList.replace("fa-xmark", "fa-bars");
    }
});


anchors.forEach(link => {
    link.addEventListener("click", (e) => {

        if (save) {
            recover = save
            recover.classList.remove("an")
        }
        save = e.target
        e.target.classList.add("an");

        ul.classList.add("nav-links-toggle");
        toggleIcon.classList.replace("fa-xmark", "fa-bars");
    });
});


window.addEventListener("click", (e) => {
    if (!ul.contains(e.target) && !toggleIcon.contains(e.target)) {
        ul.classList.add("nav-links-toggle");
        toggleIcon.classList.replace("fa-xmark", "fa-bars");
    }
});
window.addEventListener("click", (e) => {
    if (!searchBox.contains(e.target)) {
        input.classList.add("searchInput");
        input.value = ""
    }
})
// images change functionality
let images = ["./img/pngtree-laptop-with-colorful-screen-isolated-on-transperent-background-png-image_11745219-removebg-preview.png", "img/R-removebg-preview-removebg-preview.png"]
let image = document.querySelector(".hero-image img")
setInterval(() => {
    image.src = images[Math.round(Math.random())]
}, 15000);
let h1 = document.querySelector(".hero-text h1");
let h1Text = ["Find Your Perfect Laptop", "Gaming Laptop...", "Ultrabook...", "Workstation..."]
let index = 0;
let h1Dynamic;
let textChangeIndex = 0
h1.textContent = ""
setInterval(() => {
    h1Dynamic = h1Text[textChangeIndex]
    if (index < h1Dynamic.length) h1.textContent += `${h1Dynamic[index++]}`;
    else {
        if (textChangeIndex < h1Text.length - 1) ++textChangeIndex;
        else textChangeIndex = 0;
        index = 0
        h1.textContent = ""
    }
}, 150);