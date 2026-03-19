// assets/js/script.js

// seleccion de elmentos del dom

const btnsaludo = document.getElementById("btnSaludo");

const textomouse = document.getElementById("textoMouse");

const btnup = document.getElementById("btnUp");

// eventos

btnsaludo.addEventListener("click", ()=> {
//   alert('hola usuario');
let nombre = prompt ("ingrese su nombre");
alert(`hola ${nombre}, bienvenido a mi sitio web`);
console.log("hola: ", nonbre);
});

textomouse.addEventListener("mouseover", () => {
    textomouse.classList.add("resaltado");

});

textomouse.addEventListener("mouseout", () => {
    textomouse.classList.remove("resaltado");

});

btnup.addEventListener("click", () => {
    console.log("Haciendo Scroll con el btnUp");
    
    window.scrollTo({
        top:0,
        behavior: "smooth",
    });
});

window.addEventListener("scroll", ()=>{
    console.log("Scroll actual es: ", window.scrollY);
})