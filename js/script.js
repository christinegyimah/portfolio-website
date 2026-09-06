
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
    typeText(aboutquote,text,35,function(){
        aboutcursor.style.display="none";
    });
}

const projecttyping= document.getElementById("projects-typing");
const projectcursor= document.getElementById("projects-cursor")
if(projecttyping && projectcursor){
    typeText(projecttyping,"The projects that have helped me grow as a developer.",45,function(){
        projectcursor.style.display="none";
    });
}

const resumetyping= document.getElementById("resume-typing");
const resumecursor= document.getElementById("resume-cursor")
if(resumetyping && resumecursor){
    typeText(resumetyping,"A quick overview of my professional experience, education, and technical background.",45,function(){
        resumecursor.style.display="none";
    });
}

const contacttyping= document.getElementById("contact-typing");
const contactcursor= document.getElementById("contact-cursor")
if(contacttyping && contactcursor){
    typeText(contacttyping,"Have a project or idea in mind? I'd love to connect.",45,function(){
        contactcursor.style.display="none";
    });
}


const contactForm=document.querySelector(".contact-form");
const formStatus= document.getElementById("form-status");
if(contactForm&&formStatus) {
    contactForm.addEventListener("submit",function(event){
         event.preventDefault();
    formStatus.textContent="Thanks for reaching out! We will be in contact soon.";
    contactForm.reset();
    });
}