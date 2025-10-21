const button = document.getElementById("lightswitch");
const audio = new Audio("sfx.mp3")

let toggle = false;

button.addEventListener("click", function () {
    if (toggle == false) {
        document.body.style.backgroundColor = "blue";
        button.style.backgroundColor = "cornflowerblue";
        button.style.color = "rgb(244, 244, 244)";
        alert("You're blue now. That's my special attack.")
        audio.play();
        toggle = true;
    }
    else {
        document.body.style.backgroundColor = "white";
        button.style.backgroundColor = "rgb(244, 244, 244)";
        button.style.color = "black";
        alert("You're no longer blue. Electric Boogaloo.")
        toggle = false;
    }
});
