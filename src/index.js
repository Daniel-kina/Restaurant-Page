import "./styles.css";

import loadHome from "./loadHome.js";
import loadMenu from "./loadMenu.js";
import loadAbout from "./loadAbout.js";

const homeButton = document.querySelector(".Home");
const menuButton = document.querySelector(".Menu");
const aboutButton = document.querySelector(".About");

loadHome();

homeButton.addEventListener("click",() => {
    loadHome();
});

menuButton.addEventListener("click",() => {
    loadMenu();
});

aboutButton.addEventListener("click",() => {
    loadAbout();
});



