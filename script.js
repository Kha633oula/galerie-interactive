function upDate(previewPic) {

    console.log("Mouseover event triggered");
    console.log("Image source: " + previewPic.src);
    console.log("Alt text: " + previewPic.alt);

    // Mise à jour du texte
    document.getElementById("image").innerHTML = previewPic.alt;

    // Mise à jour de l'image d'arrière-plan
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {

    console.log("Mouseout event triggered");

    // Remettre le texte original
    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";

    // Réinitialiser l'image d'arrière-plan
    document.getElementById("image").style.backgroundImage = "url('')";
}
