

export default function loadMenu() {
    const content = document.querySelector("#content");
    
    content.replaceChildren();

    const para1 = document.createElement("p");
    para1.textContent = "THIS IS THE MENU BITCH";


    
    content.appendChild(para1);
    
}