const menu = document.querySelector("#mobile-menu")
const menuLinks = document.querySelector(".navbar__menu")

menu.addEventListener("click", function()  {
    menu.classList.toggle("is-active")
    menuLinks.classList.toggle("active")
})

const toggle_btn = document.getElementById("theme-toggle")
const body = document.body
const sun = document.getElementById("sun")
const moon = document.getElementById("moon");

toggle_btn.addEventListener("click", (e) => {
    e.preventDefault();
    if(body.classList.contains("day"))
    {
        body.classList.remove("day")
        body.classList.add("night")
        toggle_btn.textContent = "Day"
        sun.style.opacity = 0
        moon.style.opacity = 1
    }
    else
    {
        body.classList.remove("night");
        body.classList.add("day")
        
        toggle_btn.textContent = "Night"
        sun.style.opacity = 1
        moon.style.opacity = 0
    }
})