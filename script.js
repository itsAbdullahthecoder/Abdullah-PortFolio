const checkbox = document.getElementById("checkbox")
checkbox.addEventListener("change", () => {
  document.body.classList.toggle("dark")
})

// menu icon
const menuBtn = document.querySelector(".menu-toggle");
const menuIcon = document.querySelector(".menu-toggle i");
const nav = document.querySelector(".hdrnavsec");

menuBtn.addEventListener("click",()=>{

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){

        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");

    }else{

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    }

});

// Nav Link click hone par menu close
const links=document.querySelectorAll(".hdrnavsec a");

links.forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("active");

menuIcon.classList.remove("fa-xmark");
menuIcon.classList.add("fa-bars");

});

});


// scroll animation
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

hiddenElements.forEach(element => {

    observer.observe(element);

});


// progress bar animation
const skill_lists = document.querySelectorAll(".skill-list");

const observerone = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const progressBars = entry.target.querySelectorAll(".progress-filled");

            progressBars.forEach(bar => {

                const value = bar.dataset.progress;
                bar.style.width = value + "%";

            });

            observerone.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.3
});

skill_lists.forEach(category => {
    observerone.observe(category);
});