import ratPic from "../images/rat.webp";

export default function loadHome() {
    
    const content = document.querySelector("#content");
    content.replaceChildren();
    
    const header1 = document.createElement("h1");
    header1.textContent = "RESTAURANTE DANIELO";

    const para1 = document.createElement("p");
    para1.textContent = "WE ARE IN THE RESTAURANTE INDUSTRY FOR MORE THEN 30 YEARS.";

    const para2 = document.createElement("p");
    para2.textContent = "COME AND VISIT US!";

    const myImage = document.createElement('img');
    myImage.src = ratPic; 
    myImage.width = 500;


    content.appendChild(header1);
    content.appendChild(para1);
    content.appendChild(para2);
    content.appendChild(myImage);
}