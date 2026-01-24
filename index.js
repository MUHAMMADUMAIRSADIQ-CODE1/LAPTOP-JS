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
let imgindex = 0
setInterval(() => {
    if (imgindex < images.length) {
        image.src = images[imgindex++]
        changepopupinformation("✅ image changed sucessfully");
        popup.style.display = "block"
        setTimeout(() => {
            popup.style.display = "none"
            console.log("hogaya")
        }, 2000);
    }
    else {
        imgindex = 0
    }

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



let atags = document.querySelectorAll(".hero-buttons a");
let hero = document.querySelector(".hero-buttons")
let login = document.querySelector(".login");
let signin = document.querySelector("#signin")
let inputsecond = document.querySelector(".input-group input")
let label1 = document.querySelector(".input-group label span")
let inputpass = document.querySelector(".group input")
let label2 = document.querySelector(".group label span")
let popup = document.querySelector(".popup")
atags.forEach(item => {

    item.addEventListener("click", () => {
        login.style.display = "block";
    })
})
window.addEventListener("click", (e) => {
    if ((!login.contains(e.target)) && (!hero.contains(e.target))) {
        login.style.display = "none";
    }
})

signin.addEventListener("click", (e) => {
    e.preventDefault()
    if (inputsecond.value && inputpass.value) {
        login.style.display = "none";
        changepopupinformation("✅ Login Successful", "You have logged in successfully.");
        popup.style.display = "block"
    }
    else {
        if (!inputsecond.value && !inputpass.value) {
            label1.style.display = "inline"
            label2.style.display = "inline"
        }
        else if (!inputpass.value) {
            label1.style.display = "none"
            label2.style.display = "inline"
        }
        else {
            label2.style.display = "none"
            label1.style.display = "inline"
        }

    }
    setTimeout(() => {
        popup.style.display = "none";
    }, 2000);
})

function changepopupinformation(info1 = "", info2 = "") {
    let h3 = document.querySelector(".popup .popup-box h3")
    let p = document.querySelector(".popup .popup-box p")
    console.log(info1, info2)
    h3.textContent = `${info1}`
    p.textContent = `${info2}`
}
let buttonscard = document.querySelectorAll(".product-card button");
let spanbox = document.querySelector(".cart-count")
let spancount = 0;
buttonscard.forEach(item => {
    item.addEventListener("click", () => {
        spanbox.textContent = ++spancount;
        changepopupinformation("✅ Add to Cart successfully.");
        popup.style.display = "block";
        setTimeout(() => {
            popup.style.display = "none"
        }, 2000);
    })
})

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    // console.log(item)
    item.querySelector(".faq-question").addEventListener("click", () => {
        console.log(item)
        faqItems.forEach(i => {
            console.log(i)
            if (i !== item) i.classList.remove("active");
        });

        item.classList.toggle("active");
    });
});
