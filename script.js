// Contact Form Validation

const form = document.getElementById("contactForm");
const message = document.getElementById("msg");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const text = document.getElementById("message").value.trim();

    if(name === ""){
        message.innerHTML = "Please enter your name.";
        message.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        message.innerHTML = "Please enter a valid email.";
        message.style.color = "red";
        return;
    }

    if(text.length < 10){
        message.innerHTML = "Message should be at least 10 characters.";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "✅ Thank you! Your message has been sent successfully.";
    message.style.color = "green";

    form.reset();

});


// Smooth Navigation Highlight

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", function(){

        links.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});


// Reveal Animation

const cards = document.querySelectorAll(".card, .plan, .testimonial");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="all .8s ease";

    observer.observe(card);

});


// Current Year

document.querySelector("footer p").innerHTML =
`© ${new Date().getFullYear()} NorthPeak Digital`;
// Mobile Menu

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

});
// Animated Counter

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");
const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,20);

}
else{

counter.innerText=target+"+";

}

}

updateCounter();

});