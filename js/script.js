
function typeText(element, text, speed, complete){
    let index=0;
    element.textContent="";

    function typeChar(){
    if (index<text.length){
        element.textContent += text.charAt(index);
        index++;
        setTimeout(typeChar, speed);
    } else if(complete){
        complete();
    }
}
typeChar();
}

const roleone=document.getElementById("role-one");
const roletwo=document.getElementById("role-two");
const rolethree=document.getElementById("role-three");

if(roleone && roletwo && rolethree){
typeText(roleone, "Computer Science Student. ", 45, function(){
    typeText(roletwo, "IT Specialist. ", 45, function(){
        typeText(rolethree, "Aspiring AI Engineer.", 45);
    });
});
}

const aboutquote= document.getElementById("about-quote");
const aboutcursor= document.getElementById("about-cursor")
if(aboutquote && aboutcursor){
    const text= '"I can do all things through Christ who strengthens me. -Philippians 4:13"';
    typeText(aboutquote,text,45,function(){
        aboutcursor.style.display="none";
    });
}