function selectButton(buttons, active){
    for (let button of buttons){
        button.ariaPressed = button == active;
    }
}

let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".qp button:empty");
let current = 0;

function showSlide(n){
    if (n < 0) n = slides.length - 1;
    if (n >= slides.length) n = 0;

    slides[current].hidden = true;
    slides[n].hidden = false;
    current = n;
    selectButton(dots, dots[n]);
}

document.getElementById("prev").onclick = function(){
    showSlide(current - 1);
};
document.getElementById("next").onclick = function(){
    showSlide(current + 1);
};
for (let i = 0; i < dots.length; i++){
    dots[i].onclick = function(){
        showSlide(i);
    };
}

let video = document.querySelector("video");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    video.autoplay = false;
    video.pause();
}
for (let link of document.querySelectorAll(".qf")){
    link.onclick = function(){
        video.play();
    };
}

for (let button of document.querySelectorAll(".qi button")){
    button.onclick = function(){
        let picture = document.querySelector("#quiz img");
        let product = button.dataset.product;
        let next = document.getElementById(button.dataset.step || "answer");

        if (product){
            document.querySelector("#answer h2").textContent = "Kinder " + button.dataset.name;
            document.querySelector("#answer a").href = "page 2.html#" + product;
        }
        picture.src = "assets/" + (product || "joy") + ".png";
        picture.alt = "Kinder " + (button.dataset.name || "Joy");
        button.parentElement.hidden = true;
        next.hidden = false;
        next.querySelector("a, button").focus({preventScroll: true});
    };
}

let popup = document.querySelector("dialog");
document.querySelector(".qx").onclick = function(){
    popup.close();
};
popup.onclick = function(event){
    if (event.target == popup) popup.close();
};

for (let card of document.querySelectorAll(".qk")){
    let link = card.querySelector(".ql");
    link.onclick = function(event){
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        let preview = popup.querySelector(".qc");
        preview.style.background = getComputedStyle(card).backgroundImage;
        preview.replaceChildren(card.querySelector("img").cloneNode());
        popup.querySelector("h2").textContent = card.querySelector("h3").textContent;
        popup.querySelector("p").textContent = card.querySelector("p[hidden]").textContent;
        popup.querySelector("a").href = link.dataset.link || link.href;
        popup.showModal();
    };
}
