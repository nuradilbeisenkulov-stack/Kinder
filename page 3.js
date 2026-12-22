function selectButton(buttons, active){
    for (let button of buttons){
        button.ariaPressed = button == active;
    }
}

let years = document.querySelectorAll(".er button");
let stories = document.querySelectorAll(".et");
let photos = document.querySelectorAll(".ey");
let colors = ["#fff0c8", "#ffe0d8", "#d7f6ff"];

for (let i = 0; i < years.length; i++){
    years[i].onclick = function(){
        selectButton(years, years[i]);
        document.querySelector(".ew").style.backgroundColor = colors[i];
        for (let j = 0; j < years.length; j++){
            stories[j].hidden = i != j;
            photos[j].hidden = i != j;
        }
    };
}

let points = document.querySelectorAll(".ei button");
let layers = document.querySelectorAll(".eo details");

for (let i = 0; i < points.length; i++){
    points[i].onclick = function(){
        selectButton(points, points[i]);
        for (let j = 0; j < layers.length; j++){
            layers[j].open = i == j;
        }
    };
    layers[i].querySelector("summary").onclick = function(event){
        event.preventDefault();
        points[i].click();
    };
}
