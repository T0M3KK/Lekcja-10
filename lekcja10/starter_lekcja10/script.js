"use strict";

let avatar = document.getElementById("avatar")
let name = document.getElementById("name")
let description = document.getElementById("description")

let toggleBtn = document.getElementById("toggle-btn")

toggleBtn.addEventListener("click", function (){
    let isHero = document.body.classList.contains("hero")

    if (isHero) {
        name.textContent = "Bob"
        description.textContent = "Blob"
        avatar.src = "https://ih1.redbubble.net/image.2770313976.5980/tst,medium,507x507-pad,600x600,f8f8f8.webp"
        document.body.classList.remove("hero")
        document.body.classList.add("villain")
    }
    else {
        name.textContent = "Kaw kaw"
        description.textContent = ":3"
        avatar.src = "https://makerworld.bblmw.com/makerworld/user/20261029/1296770194/c59d345c1179ed68.jpg"
        document.body.classList.remove("villain")
        document.body.classList.add("hero")
    }
    
    
})