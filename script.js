let count = 1;

function changeImage() {

    count++;

    const image = document.getElementById("mainImage");
    const text = document.getElementById("text");
    const buttons = document.querySelector(".buttons");
    const noButton = document.querySelector(".no");

    if (count <= 6) {
        image.src = count + ".png";
    }

    if (count == 2) {
        text.innerHTML = "Are you sure? 😢";
    }

    if (count == 3) {
        text.innerHTML = "Think again... 💔";
    }

    if (count == 4) {
        text.innerHTML = "Pleseee be my valentine ";
    }
    
    if (count ==5) {
        text.innerHTML = "You have no choice 😏";
         noButton.style.display = "none"; //
    }

    if (count == 6) {
        text.innerHTML = "Knew you would say YES! 💕";
        buttons.style.display = "none"; //
    }
}
function goToSix() {

    const image = document.getElementById("mainImage");
    const text = document.getElementById("text");
    const buttons = document.querySelector(".buttons");

    image.src = "6.png";   //
    text.innerHTML = "Knew you would say YES! 💕";

    buttons.style.display = "none"; //
}
