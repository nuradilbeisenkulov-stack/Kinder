function selectButton(buttons, active){
    for (let button of buttons){
        button.ariaPressed = button == active;
    }
}

let filters = document.querySelectorAll(".wy button");
let cards = document.querySelectorAll(".wt .qk");
let category = "all";
let favorites = [];
try{
    favorites = JSON.parse(localStorage.getItem("kinder-favorites") || "[]");
}catch{
    favorites = [];
}

function showProducts(){
    for (let card of cards){
        let liked = favorites.includes(card.id);
        card.querySelector(".wi").ariaPressed = liked;
        if (category == "saved"){
            card.hidden = !liked;
        }else{
            card.hidden = category != "all" && category != card.dataset.type;
        }
    }
    document.getElementById("count").textContent = favorites.length;
    document.querySelector(".wu").hidden = category != "saved" || favorites.length > 0;
}

for (let filter of filters){
    filter.onclick = function(){
        category = filter.dataset.show;
        selectButton(filters, filter);
        showProducts();
    };
}
for (let card of cards){
    card.querySelector(".wi").onclick = function(){
        let index = favorites.indexOf(card.id);
        if (index == -1){
            favorites.push(card.id);
        }else{
            favorites.splice(index, 1);
        }
        showProducts();
        try{
            localStorage.setItem("kinder-favorites", JSON.stringify(favorites));
        }catch{
            console.log("Избранное сохранится только до обновления страницы.");
        }
    };
}
document.querySelector(".wu button").onclick = function(){
    filters[0].click();
};
showProducts();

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
