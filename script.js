// DOM selection
const changeTextBtn = document.getElementById("changeTextBtn");
const introText = document.getElementById("introText");

const toggleThemeBtn = document.getElementById("toggleThemeBtn");
const aboutCard = document.getElementById("aboutCard");

// Change text
if(changeTextBtn){
changeTextBtn.addEventListener("click", () => {
introText.textContent =
"Now learning JavaScript DOM manipulation and building interactive pages.";
console.log("Text changed");
});
}

// Toggle class
if(toggleThemeBtn){
toggleThemeBtn.addEventListener("click", () => {
aboutCard.classList.toggle("highlight");
console.log("Highlight toggled");
});
}
