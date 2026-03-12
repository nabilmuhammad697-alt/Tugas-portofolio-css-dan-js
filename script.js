let a = 10;
let b = 5;

let hasil = a + b;

console.log("Hasil penjumlahan:", hasil);


const text = "Muhammad Nabil Arrosyid";
let i = 0;

function typing(){

const title = document.querySelector("h1");

if(i < text.length){

title.innerHTML += text.charAt(i);

i++;

setTimeout(typing,100);

}
}

document.querySelector("h1").innerHTML = "";

typing();


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){

link.classList.add("active");

}

});

});


const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.style.opacity = "0";
card.style.transform = "translateY(40px)";
card.style.transition = "0.6s";

});

function showCards(){

const triggerBottom = window.innerHeight * 0.85;

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < triggerBottom){

card.style.opacity = "1";
card.style.transform = "translateY(0)";

}

});

}

window.addEventListener("scroll", showCards);


cards.forEach(card => {

card.addEventListener("click",function(){

alert("Project: " + card.innerText);

});

});


const toggle = document.getElementById("modeToggle");

toggle.addEventListener("click",function(){

document.body.classList.toggle("dark-mode");

});


setTimeout(function(){

console.log("Portfolio berhasil dimuat!");

},2000);


setInterval(function(){

console.log("Website aktif...");

},10000);