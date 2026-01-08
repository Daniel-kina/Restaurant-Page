

export default function loadAbout() {
    const content = document.querySelector("#content");

    content.replaceChildren();
    
    const para1 = document.createElement("p");
    para1.textContent = "THIS IS THE ABOUT BITCH";

    
    content.appendChild(para1);
    
}