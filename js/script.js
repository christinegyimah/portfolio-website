const roleText= "Aspiring AI Engineer.";
const roleElement= document.getElementById("typing-role");

let index=0;
roleElement.textContent= "";

function typeRole(){
    if (index<roleText.length){
        roleElement.textContent += roleText.charAt(index);
        index++;
        setTimeout(typeRole, 100);
    }
}
window.addEventListener("DOMContentLoaded", typeRole);