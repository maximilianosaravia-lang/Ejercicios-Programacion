// ejemplos /script.js

// html permite agregar contenido a un elemento
// $("#contenido") premite seleccionar el elemtno con id
// html permite agregar contenido a un elemento
//$("#contenido").html("<strong>Hola, clase </stron>");
//$("#contenido").html("<div>Hola, clase </div>");
$("#contenido").html("<img src='gato.png' alt=Foto de un gato'>");

// text pemite agregar texto a un elemento

// $("#contenido").text("Hola a todos");
$("#contenido").text("<div>Hola, clase </div>");

$("#foto").attr("src", "perro.png");
$("#foto").attr("alt", "foto de un perro");

$("#caja").width(200);

let anchoCaja = $("#caja").width();
console.log(anchoCaja);

$("#caja").height(100);

$("#caja").css("background-color", "red");

$("#caja").css({
    border: "2px solid black",
    padding: "20px",
    margin: "10px",
})

$("#caja").addClass("mi-clase");
$("#caja").removeClass("mi-clase");
$("#caja").toggleClass("mi-clase");




 $("#input").val("Susanita tiene un ratón");

let valueinput = $("#input").val();
console.log(valueinput);

//if(valueinput === "Susanita tiene un ratón"){
//    alert("El valor del input es correcto");
//}
//else{
//    alert("El valor del input es incorrecto");
//}

$("#lista").append("<li> JQuery </li>");
$("#lista").append("<li> Github </li>");

$("#lista").prepend("<li> Bootstrap </li>");

$("#lista").before("<p> introducción a front End </li>");

$("#lista").after("<p> Fin del curso </li>");

$("#lista li").css("color", "red");

$("#lista").after("<button> Agregar </button>");

$("#btn").click( () => {
    alert("Se hizo click en el botón");
});